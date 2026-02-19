import express from "express";
import { allowRoles } from "../middleware/roles";
import { createProductSchema } from "../validations/product-validator";
import {
  createProduct,
  fetchProducts,
  getProductByBarcode,
  searchProducts,
  updateProduct,
  inventrySearchProducts,
} from "../controllers/product-controller";
import { validate } from "../middleware/validate";
const router = express.Router();

router.post("/product/create-product", validate(createProductSchema), createProduct);
router.get("/product/fetch-products/:branch_id", fetchProducts);
router.get("/product/fetch-by-barcode/:barcode", getProductByBarcode);
router.get("/product/search-product/:branch_id", searchProducts);
router.put("/product/update-product/:pr_id", allowRoles("admin"), updateProduct);
router.get("/product/inventry-search-product/:branch_id", inventrySearchProducts);

export default router;
