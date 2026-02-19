import { email, z } from "zod";

export const createBranchSchema = z.object({
  body: z.object({
    name: z.string(),
    phone: z.string().min(10, "invalid phone number"),
    email: z.string().email(),

    address: z.string(),
  }),
});
