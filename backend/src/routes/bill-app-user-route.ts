import express from "express";
import { createUser, loginUser, fetchUserDetails, dashBoardStats } from "../controllers/bill-app-user-controller";
const router = express.Router();

router.post("/bill/user/create-user", createUser);
router.post("/bill/user/login-user", loginUser);
router.get("/bill/user/user-details/:user_id", fetchUserDetails);
router.get("/bill/dashboard-stats/:user_id", dashBoardStats);

export default router;
