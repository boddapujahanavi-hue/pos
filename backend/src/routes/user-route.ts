import express from "express";
import { allowRoles } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { createUserSchema, changePasswordSchema } from "../validations/user-validator";
import { createUser, changePassword, fetchUsers, getDashboardStats, updateUser } from "../controllers/user-controller";
const router = express.Router();

router.post("/user/create-user", allowRoles("super_admin"), validate(createUserSchema), createUser);
router.patch("/user/update-password/:user_id", validate(changePasswordSchema), changePassword);
router.put("/user/update-user/:user_id", allowRoles("super_admin"), updateUser);
router.get("/user/fetch-users", fetchUsers);
router.get("/user/dashboard-stats/:branch_id", getDashboardStats);

export default router;
