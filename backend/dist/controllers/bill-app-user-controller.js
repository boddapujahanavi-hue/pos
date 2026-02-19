"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashBoardStats = exports.fetchUserDetails = exports.loginUser = exports.createUser = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const sequelize_1 = require("sequelize");
const createUser = async (req, res, next) => {
    const { BillAppUsers } = await (0, db_1.default)();
    const { phone } = req.body;
    try {
        const isExist = await BillAppUsers.findOne({ where: { phone } });
        if (isExist)
            throw new apperror_1.AppError("phone already exist", 400);
        await BillAppUsers.create(req.body);
        return res.status(201).json({ message: "user created successfully", success: true });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.createUser = createUser;
const loginUser = async (req, res, next) => {
    const { BillAppUsers } = await (0, db_1.default)();
    const { phone, password } = req.body;
    try {
        const user = await BillAppUsers.findOne({
            where: { phone, password, status: true },
        });
        if (!user)
            throw new apperror_1.AppError("User not found", 404);
        return res.status(200).json({ message: "Login successful", success: true, user: user });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.loginUser = loginUser;
const fetchUserDetails = async (req, res, next) => {
    const { BillAppUsers } = await (0, db_1.default)();
    const { user_id } = req.params;
    // normalize user_id to a single string (req.params can be string | string[])
    const id = Array.isArray(user_id) ? user_id[0] : user_id;
    try {
        if (!id)
            throw new apperror_1.AppError("User id missing", 400);
        const user = await BillAppUsers.findByPk(id);
        if (!user)
            throw new apperror_1.AppError("User not found", 404);
        return res.status(200).json({ success: true, user: user });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.fetchUserDetails = fetchUserDetails;
const dashBoardStats = async (req, res, next) => {
    const { BillAppOrders } = await (0, db_1.default)();
    const { user_id } = req.params;
    // normalize user_id to a single string (req.params can be string | string[])
    const id = Array.isArray(user_id) ? user_id[0] : user_id;
    try {
        if (!id)
            throw new apperror_1.AppError("User id missing", 400);
        const [totalSales, todaySales, weeklySales, monthlySales] = await Promise.all([
            //total sales
            await BillAppOrders.sum("total_amount", { where: { user_id: id } }),
            //today sales
            await BillAppOrders.sum("total_amount", {
                where: { user_id: id, [sequelize_1.Op.and]: (0, sequelize_1.where)((0, sequelize_1.fn)("DATE", (0, sequelize_1.col)("order_date")), (0, sequelize_1.fn)("CURDATE")) },
            }),
            // weekly sales
            await BillAppOrders.sum("total_amount", {
                where: { user_id: id, [sequelize_1.Op.and]: (0, sequelize_1.where)((0, sequelize_1.fn)("YEARWEEK", (0, sequelize_1.col)("order_date")), (0, sequelize_1.fn)("YEARWEEK", (0, sequelize_1.fn)("CURDATE"))) },
            }),
            // monthly sales
            await BillAppOrders.sum("total_amount", {
                where: { user_id: id, [sequelize_1.Op.and]: (0, sequelize_1.where)((0, sequelize_1.fn)("MONTH", (0, sequelize_1.col)("order_date")), (0, sequelize_1.fn)("MONTH", (0, sequelize_1.fn)("CURDATE"))) },
            }),
        ]);
        return res.status(200).json({
            success: true,
            data: {
                totalSales,
                todaySales,
                weeklySales,
                monthlySales,
            },
        });
    }
    catch (e) {
        next(e);
    }
};
exports.dashBoardStats = dashBoardStats;
