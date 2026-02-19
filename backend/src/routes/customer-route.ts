import express from "express";
import { fetchCustomers, searchCustomer } from "../controllers/customer-controller";
const router = express.Router();

router.get("/customers/fetch-customers", fetchCustomers);
router.get("/customer/search-customer", searchCustomer);
export default router;
