"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCombos = exports.crateCombo = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const crateCombo = async (req, res, next) => {
    const { Combo, ComboProduct, sequelize } = await (0, db_1.default)();
    const transaction = await sequelize.transaction();
    const { services, ...comboData } = req.body;
    console.log(req.body);
    try {
        const checkCombo = await Combo.findOne({ where: { combo_name: comboData.combo_name } });
        if (checkCombo)
            throw new apperror_1.AppError("Combo already existed", 400);
        if (!Array.isArray(services) || services.length === 0)
            throw new apperror_1.AppError("Combo must contain services array", 400);
        const newCombo = await Combo.create(comboData, { transaction });
        for (const service of services) {
            const payLoad = { combo_id: newCombo.combo_id, ...service };
            await ComboProduct.create(payLoad, { transaction });
        }
        await transaction.commit();
        return res.status(201).json({ success: true, message: "Combo created successfully", data: { order: newCombo } });
    }
    catch (e) {
        console.error(e);
        if (transaction)
            await transaction.rollback();
        next(e);
    }
};
exports.crateCombo = crateCombo;
const fetchCombos = async (req, res, next) => {
    const { Combo, ComboProduct, Products } = await (0, db_1.default)();
    const limit = parseInt(req.query.limit || "10", 10);
    const page = parseInt(req.query.page || "1", 10);
    const branch_id = req.params;
    try {
        const offset = (page - 1) * limit;
        const products = await Combo.findAndCountAll({
            where: branch_id,
            include: { model: ComboProduct, include: [{ model: Products }] },
            offset: page === 0 ? undefined : offset,
            limit: page === 0 ? undefined : limit,
            order: [["created_at", "DESC"]],
        });
        return res.status(200).json({
            success: true,
            data: products.rows,
            currenPage: page,
            totalUsers: products.count,
            totalPages: Math.ceil(products.count / limit),
        });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.fetchCombos = fetchCombos;
