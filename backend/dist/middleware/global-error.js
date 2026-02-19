"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const apperror_1 = require("../apperror");
const globalErrorHandler = (err, req, res, _next) => {
    // Handle known (custom) errors
    if (err instanceof apperror_1.AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }
    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });
};
exports.globalErrorHandler = globalErrorHandler;
