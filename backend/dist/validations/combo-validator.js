"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createComboSchema = void 0;
const zod_1 = require("zod");
exports.createComboSchema = zod_1.z.object({
    body: zod_1.z.object({
        combo_name: zod_1.z.string().min(1),
        combo_price: zod_1.z.number().nonnegative(),
        // combo_quantity: z.number().int().nonnegative(),
    }),
});
