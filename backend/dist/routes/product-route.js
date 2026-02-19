"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const roles_1 = require("../middleware/roles");
const product_validator_1 = require("../validations/product-validator");
const product_controller_1 = require("../controllers/product-controller");
const validate_1 = require("../middleware/validate");
const router = express_1.default.Router();
router.post("/product/create-product", (0, validate_1.validate)(product_validator_1.createProductSchema), product_controller_1.createProduct);
router.get("/product/fetch-products/:branch_id", product_controller_1.fetchProducts);
router.get("/product/fetch-by-barcode/:barcode", product_controller_1.getProductByBarcode);
router.get("/product/search-product/:branch_id", product_controller_1.searchProducts);
router.put("/product/update-product/:pr_id", (0, roles_1.allowRoles)("admin"), product_controller_1.updateProduct);
router.get("/product/inventry-search-product/:branch_id", product_controller_1.inventrySearchProducts);
exports.default = router;
