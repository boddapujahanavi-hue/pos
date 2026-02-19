import express from "express";
import { allowRoles } from "../middleware/roles";
import { createBrand, fetchBrands, updateBrand } from "../controllers/brand-controller";
const router = express.Router();

router.post("/brand/create-brand", allowRoles("admin"), createBrand);
router.get("/brand/fetch-brands", fetchBrands);
router.put("/brand/update-brand/:brand_id", allowRoles("admin"), updateBrand);

export default router;
