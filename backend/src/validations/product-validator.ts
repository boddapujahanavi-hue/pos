import { z } from "zod";

export const createProductSchema = z.object({
  body: z.object({
    category_id: z.number().int().positive(),
    brand_id: z.number().int().positive(),
    product_name: z.string().min(1), // minimum one character
    mrp_price: z.number().nonnegative(),
    discount_price: z.number().nonnegative(),
    quantity: z.number().int().nonnegative(),
    qty_alert: z.number().int().nonnegative(),
  }),
});

// z.number() The value must be a number (not a string, not null)
// .int() It must be an integer (no decimals allowed)
// .nonnegative() It must be greater than or equal to 0 (>= 0)
