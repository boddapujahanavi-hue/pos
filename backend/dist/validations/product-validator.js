"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProductSchema = void 0;
const zod_1 = require("zod");
exports.createProductSchema = zod_1.z.object({
    body: zod_1.z.object({
        category_id: zod_1.z.number().int().positive(),
        brand_id: zod_1.z.number().int().positive(),
        product_name: zod_1.z.string().min(1), // minimum one character
        mrp_price: zod_1.z.number().nonnegative(),
        discount_price: zod_1.z.number().nonnegative(),
        quantity: zod_1.z.number().int().nonnegative(),
        qty_alert: zod_1.z.number().int().nonnegative(),
    }),
});
// z.number() The value must be a number (not a string, not null)
// .int() It must be an integer (no decimals allowed)
// .nonnegative() It must be greater than or equal to 0 (>= 0)
