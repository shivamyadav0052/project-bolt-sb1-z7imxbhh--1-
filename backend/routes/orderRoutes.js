import express from "express";
import { createOrder, getOrders } from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);   // Create new order
router.get("/", getOrders);      // Admin - fetch all orders

export default router;
