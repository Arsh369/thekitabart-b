import express from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  deleteOrder,
} from "../controllers/orderController.js";

const router = express.Router();

// POST new order
router.post("/", createOrder);

// GET all orders
router.get("/", getOrders);

// GET single order by ID
router.get("/:id", getOrderById);

// DELETE order by ID
router.delete("/:id", deleteOrder);

export default router;
