"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bill_app_order_controller_1 = require("../controllers/bill-app-order-controller");
const router = express_1.default.Router();
router.post("/bill/orders/create-order", bill_app_order_controller_1.placeOrderForBillApp);
router.post("/bill/fetch-orders", bill_app_order_controller_1.fetchBillAppOrders);
exports.default = router;
