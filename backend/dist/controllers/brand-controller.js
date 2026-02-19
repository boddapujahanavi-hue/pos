"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBrand = exports.fetchBrands = exports.createBrand = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const createBrand = async (req, res, next) => {
    const { Brands } = await (0, db_1.default)();
    const { brand_name } = req.body;
    try {
        const checkBrand = await Brands.findOne({ where: { brand_name } });
        if (checkBrand)
            throw new apperror_1.AppError("Brand already exist", 400);
        await Brands.create(req.body);
        return res.status(201).json({ message: "created successfully", success: true });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.createBrand = createBrand;
const fetchBrands = async (req, res, next) => {
    const { Brands } = await (0, db_1.default)();
    const pageQuery = req.query.page;
    const limitQuery = req.query.limit;
    const isPaginationEnabled = pageQuery && limitQuery;
    const page = isPaginationEnabled ? parseInt(pageQuery, 10) : undefined;
    const limit = isPaginationEnabled ? parseInt(limitQuery, 10) : undefined;
    const offset = isPaginationEnabled && page && limit ? (page - 1) * limit : undefined;
    try {
        const brands = await Brands.findAndCountAll({
            ...(isPaginationEnabled && {
                limit,
                offset,
            }),
            order: [["created_at", "DESC"]],
        });
        return res.status(200).json({
            success: true,
            data: brands.rows,
            totalBrands: brands.count,
            currenPage: isPaginationEnabled ? page : null,
            totalPages: isPaginationEnabled ? Math.ceil(brands.count / limit) : 1,
        });
    }
    catch (e) {
        next(e);
    }
};
exports.fetchBrands = fetchBrands;
const updateBrand = async (req, res, next) => {
    const { Brands } = await (0, db_1.default)();
    const { brand_id } = req.params;
    try {
        const [updated] = await Brands.update(req.body, { where: { brand_id } });
        if (updated === 0)
            throw new apperror_1.AppError("Brand not found", 404);
        return res.status(200).json({ success: true, message: "Updated successfully" });
    }
    catch (e) {
        next(e);
    }
};
exports.updateBrand = updateBrand;
