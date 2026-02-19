import express from "express";
import { createProduct, fetchProducts, updateBillAppProduct } from "../controllers/bill-app-product-controller";
const router = express.Router();

router.post("/bill/product/create-product", createProduct);
router.get("/bill/product/fetch-products", fetchProducts);
router.put("/bill/product/update-product/:pr_id", updateBillAppProduct);

export default router;
