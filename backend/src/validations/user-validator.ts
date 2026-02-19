import { z } from "zod";

export const createUserSchema = z.object({
  body: z.object({
    branch_id: z.number().positive(),
    name: z.string(),
    email: z.email(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["admin", "branch", "cashier", "super_admin"]).optional(),
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    password: z.string().min(6, "Password must be at least 6 characters"),
  }),
});
