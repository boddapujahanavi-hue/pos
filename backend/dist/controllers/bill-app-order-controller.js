"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchBillAppOrders = exports.placeOrderForBillApp = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const sequelize_1 = require("sequelize");
const placeOrderForBillApp = async (req, res, next) => {
    const { BillAppOrders, BillAppOrderProducts, sequelize } = await (0, db_1.default)();
    const transaction = await sequelize.transaction();
    const { items, ...orderData } = req.body;
    try {
        if (!Array.isArray(items) || items.length === 0)
            throw new apperror_1.AppError("Items array must contain", 400);
        const newOrder = await BillAppOrders.create({
            ...orderData,
            user_id: orderData.user_id,
        }, { transaction });
        for (const item of items) {
            // create order product
            await BillAppOrderProducts.create({
                order_id: newOrder.order_id,
                pr_id: item.pr_id,
                quantity: item.quantity,
                price: item.price,
            }, { transaction });
        }
        await transaction.commit();
        return res.status(201).json({ success: true, message: "Order placed successfully", data: newOrder });
    }
    catch (e) {
        console.error(e);
        if (transaction)
            await transaction.rollback();
        next(e);
    }
};
exports.placeOrderForBillApp = placeOrderForBillApp;
const fetchBillAppOrders = async (req, res, next) => {
    const { BillAppOrders, BillAppOrderProducts, BillAppProducts } = await (0, db_1.default)();
    const limit = parseInt(req.query.limit || "10", 10);
    const page = parseInt(req.query.page || "1", 10);
    const { startDate, endDate, user_id } = req.body;
    try {
        const offset = (page - 1) * limit;
        // dynamic where condition
        let whereClause = { user_id };
        // If date range is provided, add it to the where condition
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            // Force times to full-day range
            const normalizedStart = new Date(start.setHours(0, 0, 0, 0));
            const normalizedEnd = new Date(end.setHours(23, 59, 59, 999));
            whereClause.created_at = {
                [sequelize_1.Op.between]: [normalizedStart, normalizedEnd],
            };
        }
        const orders = await BillAppOrders.findAndCountAll({
            where: whereClause,
            include: [
                {
                    model: BillAppOrderProducts,
                    attributes: ["order_id", "quantity", "price"],
                    include: [
                        {
                            model: BillAppProducts,
                            required: false,
                        },
                    ],
                },
            ],
            offset: page === 0 ? undefined : offset,
            limit: page === 0 ? undefined : limit,
            distinct: true,
            order: [["created_at", "DESC"]],
        });
        return res.status(200).json({
            success: true,
            data: orders.rows,
            currenPage: page,
            totalOrders: orders.count,
            totalPages: Math.ceil(orders.count / limit),
        });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.fetchBillAppOrders = fetchBillAppOrders;
