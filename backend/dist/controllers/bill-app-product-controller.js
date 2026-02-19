"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBillAppProduct = exports.fetchProducts = exports.createProduct = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const createProduct = async (req, res, next) => {
    const { BillAppProducts } = await (0, db_1.default)();
    try {
        await BillAppProducts.create(req.body);
        return res.status(201).json({ success: true, message: "Product created successfully" });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.createProduct = createProduct;
const fetchProducts = async (req, res, next) => {
    const { BillAppProducts } = await (0, db_1.default)();
    try {
        const products = await BillAppProducts.findAll({});
        return res.status(200).json({
            success: true,
            data: products,
        });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.fetchProducts = fetchProducts;
const updateBillAppProduct = async (req, res, next) => {
    const { BillAppProducts } = await (0, db_1.default)();
    const { pr_id } = req.params;
    try {
        const [updated] = await BillAppProducts.update(req.body, { where: { pr_id } });
        if (updated === 0)
            throw new apperror_1.AppError("Product not found", 404);
        return res.status(200).json({ success: true, message: "updated successfully" });
    }
    catch (e) {
        next(e);
    }
};
exports.updateBillAppProduct = updateBillAppProduct;
