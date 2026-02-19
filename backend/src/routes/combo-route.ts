import express from "express";
import { validate } from "../middleware/validate";
import { createComboSchema } from "../validations/combo-validator";
import { crateCombo, fetchCombos } from "../controllers/combo-controller";
const router = express.Router();

router.post("/combo/create-combo", validate(createComboSchema), crateCombo);
router.get("/combo/fetch-combos/:branch_id", fetchCombos);

export default router;
