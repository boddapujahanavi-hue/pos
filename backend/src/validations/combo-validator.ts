import { z } from "zod";

export const createComboSchema = z.object({
  body: z.object({
    combo_name: z.string().min(1),
    combo_price: z.number().nonnegative(),
    // combo_quantity: z.number().int().nonnegative(),
  }),
});
