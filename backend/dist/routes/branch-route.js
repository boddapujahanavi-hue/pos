"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const roles_1 = require("../middleware/roles");
const branch_controller_1 = require("../controllers/branch-controller");
const validate_1 = require("../middleware/validate");
const branch_validator_1 = require("../validations/branch-validator");
const router = express_1.default.Router();
router.post("/branch/create-branch", (0, roles_1.allowRoles)("super_admin"), (0, validate_1.validate)(branch_validator_1.createBranchSchema), branch_controller_1.createBranch);
router.get("/branch/fetch-branches", branch_controller_1.fetchBranchs);
router.put("/branch/update-branch/:branch_id", (0, roles_1.allowRoles)("super_admin"), branch_controller_1.updateBranch);
exports.default = router;
