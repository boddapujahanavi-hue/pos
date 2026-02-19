"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategory = void 0;
const db_1 = __importDefault(require("../misc/db"));
const createCategory = async (req, res, next) => {
    const { Category } = await (0, db_1.default)();
    try {
        await Category.create(req.body);
        return res.status(201).json({ success: true });
    }
    catch (e) {
        next(e);
    }
};
exports.createCategory = createCategory;
