"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bill_app_product_controller_1 = require("../controllers/bill-app-product-controller");
const router = express_1.default.Router();
router.post("/bill/product/create-product", bill_app_product_controller_1.createProduct);
router.get("/bill/product/fetch-products", bill_app_product_controller_1.fetchProducts);
router.put("/bill/product/update-product/:pr_id", bill_app_product_controller_1.updateBillAppProduct);
exports.default = router;
