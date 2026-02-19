"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = exports.fetchUsers = exports.updateUser = exports.changePassword = exports.createUser = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const bcrypt_1 = __importDefault(require("bcrypt"));
const sequelize_1 = require("sequelize");
const createUser = async (req, res, next) => {
    const { Users } = await (0, db_1.default)();
    const { email, password } = req.body;
    try {
        const isExist = await Users.findOne({ where: { email } });
        if (isExist)
            throw new apperror_1.AppError("Email already exist", 400);
        //hash password
        const salt = await bcrypt_1.default.genSalt(10);
        const hashedPassword = await bcrypt_1.default.hash(password, salt);
        req.body.password = hashedPassword;
        await Users.create(req.body);
        return res.status(201).json({ message: "user created successfully", success: true });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.createUser = createUser;
const changePassword = async (req, res, next) => {
    const { Users } = await (0, db_1.default)();
    const { user_id } = req.params;
    let { password } = req.body;
    try {
        const salt = await bcrypt_1.default.genSalt(10);
        const hashPassword = await bcrypt_1.default.hash(password, salt);
        const [updated] = await Users.update({ password: hashPassword }, { where: { user_id } });
        if (updated === 0)
            throw new apperror_1.AppError("User not found", 404);
        return res.status(200).json({ success: true, message: "Password changed successfully" });
    }
    catch (e) {
        next(e);
    }
};
exports.changePassword = changePassword;
const updateUser = async (req, res, next) => {
    const { Users } = await (0, db_1.default)();
    const { user_id } = req.params;
    try {
        const [updated] = await Users.update(req.body, { where: { user_id } });
        if (updated === 0)
            throw new apperror_1.AppError("User not found", 404);
        return res.status(200).json({ success: true, message: "Updated successfully" });
    }
    catch (e) {
        next(e);
    }
};
exports.updateUser = updateUser;
const fetchUsers = async (req, res, next) => {
    const { Users, Branch } = await (0, db_1.default)();
    const limit = parseInt(req.query.limit || "10", 10);
    const page = parseInt(req.query.page || "1", 10);
    try {
        const offset = (page - 1) * limit;
        const users = await Users.findAndCountAll({
            include: [
                {
                    model: Branch,
                },
            ],
            offset: page === 0 ? undefined : offset,
            limit: page === 0 ? undefined : limit,
            order: [["created_at", "DESC"]],
        });
        return res.status(200).json({
            success: true,
            data: users.rows,
            currenPage: page,
            totalUsers: users.count,
            totalPages: Math.ceil(users.count / limit),
        });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.fetchUsers = fetchUsers;
const getDashboardStats = async (req, res, next) => {
    const { Orders, Customer, Products, sequelize } = await (0, db_1.default)();
    const { branch_id } = req.params;
    try {
        const [totalOrders, totalSales, totalCustomers, totalProducts, lowStockProducts, outOfStockProducts, todaySales, weekSales, monthSales,] = await Promise.all([
            // orders count
            await Orders.count({ where: { branch_id } }),
            // total sales
            await Orders.sum("total_amount", { where: { branch_id } }),
            // customer count
            await Customer.count(),
            // products count
            await Products.count({ where: { branch_id } }),
            // low stock products count
            await Products.count({
                where: { branch_id, [sequelize_1.Op.and]: sequelize.literal("quantity <= qty_alert") },
            }),
            // out of stock products count
            await Products.count({
                where: {
                    branch_id,
                    quantity: {
                        [sequelize_1.Op.eq]: 0,
                    },
                },
            }),
            // today sales
            await Orders.sum("total_amount", {
                where: { branch_id, [sequelize_1.Op.and]: (0, sequelize_1.where)((0, sequelize_1.fn)("DATE", (0, sequelize_1.col)("order_date")), (0, sequelize_1.fn)("CURDATE")) },
            }),
            // weekly sales
            await Orders.sum("total_amount", {
                where: { branch_id, [sequelize_1.Op.and]: (0, sequelize_1.where)((0, sequelize_1.fn)("YEARWEEK", (0, sequelize_1.col)("order_date")), (0, sequelize_1.fn)("YEARWEEK", (0, sequelize_1.fn)("CURDATE"))) },
            }),
            // monthly sales
            await Orders.sum("total_amount", {
                where: { branch_id, [sequelize_1.Op.and]: (0, sequelize_1.where)((0, sequelize_1.fn)("MONTH", (0, sequelize_1.col)("order_date")), (0, sequelize_1.fn)("MONTH", (0, sequelize_1.fn)("CURDATE"))) },
            }),
        ]);
        return res.status(200).json({
            success: true,
            data: {
                totalOrders,
                totalSales,
                totalCustomers,
                totalProducts,
                lowStockProducts,
                outOfStockProducts,
                todaySales,
                weekSales,
                monthSales,
            },
        });
    }
    catch (e) {
        next(e);
    }
};
exports.getDashboardStats = getDashboardStats;
