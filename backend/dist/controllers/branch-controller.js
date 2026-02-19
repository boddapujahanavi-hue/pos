"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBranch = exports.fetchBranchs = exports.createBranch = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const sequelize_1 = require("sequelize");
const createBranch = async (req, res, next) => {
    const { Branch } = await (0, db_1.default)();
    const { phone, email } = req.body;
    try {
        const existing = await Branch.findOne({
            where: {
                [sequelize_1.Op.or]: [{ phone }, { email }],
            },
        });
        if (existing)
            throw new apperror_1.AppError("Phone/Email already in use", 400);
        await Branch.create(req.body);
        return res.status(201).json({ message: "Branch created successfully", success: true });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.createBranch = createBranch;
const fetchBranchs = async (req, res, next) => {
    const { Branch } = await (0, db_1.default)();
    try {
        const branchs = await Branch.findAll();
        return res.status(200).json({ data: branchs, success: true });
    }
    catch (e) {
        next(e);
    }
};
exports.fetchBranchs = fetchBranchs;
const updateBranch = async (req, res, next) => {
    const { Branch } = await (0, db_1.default)();
    const { branch_id } = req.params;
    try {
        const [updated] = await Branch.update(req.body, { where: { branch_id } });
        if (updated === 0)
            throw new apperror_1.AppError("Branch not found", 404);
        return res.status(200).json({ success: true, message: "Updated successfully" });
    }
    catch (e) {
        next(e);
    }
};
exports.updateBranch = updateBranch;
