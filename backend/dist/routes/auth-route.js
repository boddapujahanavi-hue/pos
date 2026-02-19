"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_validator_1 = require("../validations/auth-validator");
const validate_1 = require("../middleware/validate");
const auth_controller_1 = require("../controllers/auth-controller");
const router = express_1.default.Router();
router.post("/auth/login", (0, validate_1.validate)(auth_validator_1.loginSchema), auth_controller_1.loginUser);
router.post("/auth/refresh", auth_controller_1.refreshToken);
exports.default = router;
