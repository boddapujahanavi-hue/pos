"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBranchSchema = void 0;
const zod_1 = require("zod");
exports.createBranchSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string(),
        phone: zod_1.z.string().min(10, "invalid phone number"),
        email: zod_1.z.string().email(),
        address: zod_1.z.string(),
    }),
});
