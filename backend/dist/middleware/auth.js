"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const apperror_1 = require("../apperror");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const keys_1 = require("../misc/keys");
const auth = async (req, res, next) => {
    let token = req.headers.authorization;
    if (!token || !token.startsWith("Bearer "))
        throw new apperror_1.AppError("Unauthorized: No token provided", 401);
    token = token.split(" ")["1"];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, keys_1.ACCESS_TOKEN_SECRET);
        req.user = decoded; // attach user to req
        next();
    }
    catch (e) {
        throw new apperror_1.AppError("Invalid or expired token", 401);
    }
};
exports.auth = auth;
