"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.inventrySearchProducts = exports.updateProduct = exports.searchProducts = exports.getProductByBarcode = exports.fetchProducts = exports.createProduct = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const sequelize_1 = require("sequelize");
const createProduct = async (req, res, next) => {
    const { Products, sequelize } = await (0, db_1.default)();
    //   const transaction = await sequelize.transaction();
    const { barcode, is_product } = req.body;
    try {
        if (is_product != 0) {
            const checkBarcode = await Products.findOne({ where: { barcode } });
            if (checkBarcode)
                throw new apperror_1.AppError("Barcode already exist", 400);
        }
        await Products.create(req.body);
        return res.status(201).json({ success: true, message: "Product created successfully" });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.createProduct = createProduct;
const fetchProducts = async (req, res, next) => {
    const { Products, Brands, Category } = await (0, db_1.default)();
    const { branch_id } = req.params;
    const pageQuery = req.query.page;
    const limitQuery = req.query.limit;
    const isPaginationEnabled = pageQuery && limitQuery;
    const page = isPaginationEnabled ? parseInt(pageQuery, 10) : undefined;
    const limit = isPaginationEnabled ? parseInt(limitQuery, 10) : undefined;
    const offset = isPaginationEnabled && page && limit ? (page - 1) * limit : undefined;
    try {
        const products = await Products.findAndCountAll({
            where: { branch_id },
            include: [{ model: Brands }, { model: Category }],
            ...(isPaginationEnabled && {
                limit,
                offset,
            }),
            order: [["created_at", "DESC"]],
        });
        return res.status(200).json({
            success: true,
            data: products.rows,
            totalProducts: products.count,
            currentPage: isPaginationEnabled ? page : null,
            totalPages: isPaginationEnabled ? Math.ceil(products.count / limit) : 1,
        });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.fetchProducts = fetchProducts;
const getProductByBarcode = async (req, res, next) => {
    const { Products, Category, Brands, Users } = await (0, db_1.default)();
    const { barcode } = req.params;
    try {
        if (!barcode)
            throw new apperror_1.AppError("Barcode is required", 400);
        const product = await Products.findOne({
            where: { barcode, status: "available" },
            include: [{ model: Category, attributes: ["category"] }],
            raw: true,
            nest: true,
        });
        if (!product)
            throw new apperror_1.AppError("Product not found", 404);
        return res.status(200).json({ success: true, data: product });
    }
    catch (e) {
        next(e);
    }
};
exports.getProductByBarcode = getProductByBarcode;
const searchProducts = async (req, res, next) => {
    const { Products, Combo } = await (0, db_1.default)();
    const { search } = req.query;
    const { branch_id } = req.params;
    try {
        if (!search)
            throw new apperror_1.AppError("Search parameter is required", 400);
        const productsData = await Products.findAll({
            where: {
                status: "available",
                branch_id,
                [sequelize_1.Op.or]: [{ product_name: { [sequelize_1.Op.like]: `%${search}%` } }, { barcode: { [sequelize_1.Op.like]: `%${search}%` } }],
            },
            include: [],
            raw: true,
            nest: false,
        });
        const combosData = await Combo.findAll({
            where: {
                branch_id,
                combo_name: { [sequelize_1.Op.like]: `%${search}%` },
            },
        });
        // 🔄 3. Transform both result sets
        const transformedProducts = productsData.map((p) => ({
            quantity: p.quantity,
            pr_id: p.pr_id,
            category_id: p.category_id,
            product_name: p.product_name,
            product_price: p.mrp_price,
            discount_price: p.discount_price,
            barcode: p.barcode,
            gst: p.gst,
            is_combo: false,
        }));
        const transformedCombos = combosData.map((combo) => ({
            product_name: combo.combo_name,
            product_price: combo.combo_price,
            discount_price: combo.combo_price,
            barcode: combo.combo_id, // treat combo_id as barcode for scanning
            pr_id: combo.combo_id,
            is_combo: true,
            gst: combo.combo_gst,
            category_id: 2,
        }));
        // 🟦 4. Merge both
        const finalData = [...transformedProducts, ...transformedCombos];
        return res.status(200).json({
            count: finalData.length,
            products: finalData,
        });
    }
    catch (e) {
        next(e);
    }
};
exports.searchProducts = searchProducts;
const updateProduct = async (req, res, next) => {
    const { Products } = await (0, db_1.default)();
    const { pr_id } = req.params;
    try {
        const [updated] = await Products.update(req.body, { where: { pr_id } });
        if (updated === 0)
            throw new apperror_1.AppError("Product not found", 404);
        return res.status(200).json({ success: true, message: "updated successfully" });
    }
    catch (e) {
        next(e);
    }
};
exports.updateProduct = updateProduct;
const inventrySearchProducts = async (req, res, next) => {
    const { Products, Combo } = await (0, db_1.default)();
    const { search } = req.query;
    const { branch_id } = req.params;
    try {
        if (!search)
            throw new apperror_1.AppError("Search parameter is required", 400);
        const productsData = await Products.findAll({
            where: {
                status: "available",
                branch_id,
                [sequelize_1.Op.or]: [{ product_name: { [sequelize_1.Op.like]: `%${search}%` } }, { barcode: { [sequelize_1.Op.like]: `%${search}%` } }],
            },
            include: [],
            raw: true,
            nest: false,
        });
        return res.status(200).json({
            count: productsData.length,
            products: productsData,
        });
    }
    catch (e) {
        next(e);
    }
};
exports.inventrySearchProducts = inventrySearchProducts;
