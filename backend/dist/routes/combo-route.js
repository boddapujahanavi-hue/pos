"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const validate_1 = require("../middleware/validate");
const combo_validator_1 = require("../validations/combo-validator");
const combo_controller_1 = require("../controllers/combo-controller");
const router = express_1.default.Router();
router.post("/combo/create-combo", (0, validate_1.validate)(combo_validator_1.createComboSchema), combo_controller_1.crateCombo);
router.get("/combo/fetch-combos/:branch_id", combo_controller_1.fetchCombos);
exports.default = router;
