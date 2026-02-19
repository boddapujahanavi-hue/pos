"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePasswordSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        branch_id: zod_1.z.number().positive(),
        name: zod_1.z.string(),
        email: zod_1.z.email(),
        password: zod_1.z.string().min(6, "Password must be at least 6 characters"),
        role: zod_1.z.enum(["admin", "branch", "cashier", "super_admin"]).optional(),
    }),
});
exports.changePasswordSchema = zod_1.z.object({
    body: zod_1.z.object({
        password: zod_1.z.string().min(6, "Password must be at least 6 characters"),
    }),
});
