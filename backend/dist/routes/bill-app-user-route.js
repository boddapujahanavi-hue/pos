"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bill_app_user_controller_1 = require("../controllers/bill-app-user-controller");
const router = express_1.default.Router();
router.post("/bill/user/create-user", bill_app_user_controller_1.createUser);
router.post("/bill/user/login-user", bill_app_user_controller_1.loginUser);
router.get("/bill/user/user-details/:user_id", bill_app_user_controller_1.fetchUserDetails);
router.get("/bill/dashboard-stats/:user_id", bill_app_user_controller_1.dashBoardStats);
exports.default = router;
