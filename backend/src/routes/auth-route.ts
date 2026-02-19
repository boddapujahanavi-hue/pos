import express from "express";
import { loginSchema } from "../validations/auth-validator";
import { validate } from "../middleware/validate";
import { loginUser, refreshToken } from "../controllers/auth-controller";
const router = express.Router();

router.post("/auth/login", validate(loginSchema), loginUser);
router.post("/auth/refresh", refreshToken);

export default router;