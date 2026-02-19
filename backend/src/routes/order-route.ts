import express from "express";
import { placeOrder, fetchOrders, fetchOrderById, fetchCustomerOrders } from "../controllers/order-controller";
const router = express.Router();

router.post("/orders/place-order", placeOrder);
router.get("/orders/fetch-orders", fetchOrders);
router.get("/orders/fetch-order-byid/:order_id", fetchOrderById);
router.get("/orders/fetch-customer-orders/:phone", fetchCustomerOrders);

export default router;
