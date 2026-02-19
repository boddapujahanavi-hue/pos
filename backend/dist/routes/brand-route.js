"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const roles_1 = require("../middleware/roles");
const brand_controller_1 = require("../controllers/brand-controller");
const router = express_1.default.Router();
router.post("/brand/create-brand", (0, roles_1.allowRoles)("admin"), brand_controller_1.createBrand);
router.get("/brand/fetch-brands", brand_controller_1.fetchBrands);
router.put("/brand/update-brand/:brand_id", (0, roles_1.allowRoles)("admin"), brand_controller_1.updateBrand);
exports.default = router;
