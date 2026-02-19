import express from "express";
import { allowRoles } from "../middleware/roles";
import { createBranch, fetchBranchs, updateBranch } from "../controllers/branch-controller";
import { validate } from "../middleware/validate";
import { createBranchSchema } from "../validations/branch-validator";
const router = express.Router();

router.post("/branch/create-branch", allowRoles("super_admin"), validate(createBranchSchema), createBranch);
router.get("/branch/fetch-branches", fetchBranchs);
router.put("/branch/update-branch/:branch_id", allowRoles("super_admin"), updateBranch);

export default router;
