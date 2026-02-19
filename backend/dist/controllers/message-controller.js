"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchChatHistory = void 0;
const db_1 = __importDefault(require("../misc/db"));
const sequelize_1 = require("sequelize");
const fetchChatHistory = async (req, res, next) => {
    const { Messages } = await (0, db_1.default)();
    const { sender_id, receiver_id } = req.params;
    const page = parseInt(req.query.page || "1", 10);
    const limit = parseInt(req.query.limit || "10", 10);
    try {
        const offset = (page - 1) * limit;
        const messages = await Messages.findAndCountAll({
            where: {
                [sequelize_1.Op.or]: [
                    { sender_id, receiver_id },
                    { receiver_id, sender_id },
                ],
            },
            limit,
            offset,
        });
        return res.status(200).json({
            data: messages.rows,
            pagenation: {
                currentPage: page,
                totalMessages: messages.count,
                totalPages: Math.ceil(messages.count / limit),
            },
        });
    }
    catch (e) {
        next();
    }
};
exports.fetchChatHistory = fetchChatHistory;
