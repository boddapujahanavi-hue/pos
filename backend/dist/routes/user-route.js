"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const roles_1 = require("../middleware/roles");
const validate_1 = require("../middleware/validate");
const user_validator_1 = require("../validations/user-validator");
const user_controller_1 = require("../controllers/user-controller");
const router = express_1.default.Router();
router.post("/user/create-user", (0, roles_1.allowRoles)("super_admin"), (0, validate_1.validate)(user_validator_1.createUserSchema), user_controller_1.createUser);
router.patch("/user/update-password/:user_id", (0, validate_1.validate)(user_validator_1.changePasswordSchema), user_controller_1.changePassword);
router.put("/user/update-user/:user_id", (0, roles_1.allowRoles)("super_admin"), user_controller_1.updateUser);
router.get("/user/fetch-users", user_controller_1.fetchUsers);
router.get("/user/dashboard-stats/:branch_id", user_controller_1.getDashboardStats);
exports.default = router;
