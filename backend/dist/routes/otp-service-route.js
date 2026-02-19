"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
const tapxstream_top_1 = require("../service/tapxstream-top");
router.post("/service/send-otp", tapxstream_top_1.sendSMS);
exports.default = router;
