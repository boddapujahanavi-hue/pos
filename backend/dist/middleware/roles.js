"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.allowRoles = void 0;
const apperror_1 = require("../apperror");
const allowRoles = (...roles) => (req, res, next) => {
    const user = req.user;
    if (!roles.includes(user.role))
        throw new apperror_1.AppError("Forbidden: Not allowed", 403);
    next();
};
exports.allowRoles = allowRoles;
