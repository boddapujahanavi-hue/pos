"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.refreshToken = exports.loginUser = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const keys_1 = require("../misc/keys");
const loginUser = async (req, res, next) => {
    const { Users, Branch } = await (0, db_1.default)();
    const { email, password } = req.body;
    try {
        const user = await Users.findOne({
            where: { email, status: true },
            include: {
                model: Branch,
            },
        });
        if (!user)
            throw new apperror_1.AppError("User not found", 404);
        const isValidPassword = await bcrypt_1.default.compare(password, user.password);
        if (!isValidPassword)
            throw new apperror_1.AppError("invalid credentilas", 401);
        await user.update({ last_login: new Date() });
        let payload = {
            user_id: user.user_id,
            email: user.email,
            role: user.role,
        };
        const accessToken = jsonwebtoken_1.default.sign(payload, keys_1.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
        const refreshToken = jsonwebtoken_1.default.sign(payload, keys_1.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });
        return res.status(200).json({ message: "Login successful", success: true, accessToken, refreshToken, user: user });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.loginUser = loginUser;
const refreshToken = async (req, res, next) => {
    const { refreshToken } = req.body;
    try {
        if (!refreshToken)
            throw new apperror_1.AppError("Refresh token missing", 401);
        const decoded = jsonwebtoken_1.default.verify(refreshToken, keys_1.REFRESH_TOKEN_SECRET); // if jwt.JwtPayload not works remove this and try below if condition
        // if (typeof decoded === "string") throw new AppError("Invalid refresh token", 401);
        const payload = {
            user_id: decoded.user_id,
            email: decoded.email,
            role: decoded.role,
        };
        const newAccessToken = jsonwebtoken_1.default.sign(payload, keys_1.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
        return res.status(200).json({ accessToken: newAccessToken });
    }
    catch (e) {
        next(e);
    }
};
exports.refreshToken = refreshToken;
