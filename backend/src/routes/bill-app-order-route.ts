import express from "express";
import { placeOrderForBillApp, fetchBillAppOrders } from "../controllers/bill-app-order-controller";
const router = express.Router();

router.post("/bill/orders/create-order", placeOrderForBillApp);
router.post("/bill/fetch-orders", fetchBillAppOrders);

export default router;
