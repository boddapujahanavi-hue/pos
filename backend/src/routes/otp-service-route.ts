import express from "express";
const router = express.Router();
import { sendSMS } from "../service/tapxstream-top";

router.post("/service/send-otp", sendSMS);

export default router;
