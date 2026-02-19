"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const order_controller_1 = require("../controllers/order-controller");
const router = express_1.default.Router();
router.post("/orders/place-order", order_controller_1.placeOrder);
router.get("/orders/fetch-orders", order_controller_1.fetchOrders);
router.get("/orders/fetch-order-byid/:order_id", order_controller_1.fetchOrderById);
router.get("/orders/fetch-customer-orders/:phone", order_controller_1.fetchCustomerOrders);
exports.default = router;
