"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchCustomer = exports.fetchCustomers = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const sequelize_1 = require("sequelize");
const fetchCustomers = async (req, res, next) => {
    const { Customer } = await (0, db_1.default)();
    const limit = parseInt(req.query.limit || "10", 10);
    const page = parseInt(req.query.page || "1", 10);
    try {
        const offset = (page - 1) * limit;
        const customers = await Customer.findAndCountAll({
            offset: page === 0 ? undefined : offset,
            limit: page === 0 ? undefined : limit,
            order: [["created_at", "DESC"]],
        });
        return res.status(200).json({
            success: true,
            data: customers.rows,
            currenPage: page,
            totalUsers: customers.count,
            totalPages: Math.ceil(customers.count / limit),
        });
    }
    catch (e) {
        next(e);
    }
};
exports.fetchCustomers = fetchCustomers;
const searchCustomer = async (req, res, next) => {
    const { Customer } = await (0, db_1.default)();
    const { search } = req.query;
    try {
        if (!search)
            throw new apperror_1.AppError("Search parameter is required", 400);
        const customers = await Customer.findAll({
            where: {
                [sequelize_1.Op.or]: [{ customer_phone: { [sequelize_1.Op.like]: `%${search}%` } }],
            },
            raw: true,
            nest: false,
        });
        return res.status(200).json({
            data: customers,
        });
    }
    catch (e) {
        next(e);
    }
};
exports.searchCustomer = searchCustomer;
