import expres from "express";
import { createCategory } from "../controllers/category-controller";
const router = expres.Router();

router.post("/category/create-category", createCategory);
export default router;
