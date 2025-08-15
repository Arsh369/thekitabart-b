import express from "express";
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";
import { isAdmin } from "../middleware/isAdminMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/", getBooks); // GET all books
router.get("/:id", getBookById); // GET single book
router.post("/", protect, isAdmin, createBook);
router.put("/:id", protect, isAdmin, updateBook);
router.delete("/:id", protect, isAdmin, deleteBook);

export default router;
