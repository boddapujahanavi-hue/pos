import express from "express";
const router = express.Router();
import { fetchChatHistory } from "../controllers/message-controller";

router.get("/messages/fetch-history/:sender_id/:receiver_id", fetchChatHistory);

export default router;
