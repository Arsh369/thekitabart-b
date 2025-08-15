import express from "express";
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";

const router = express.Router();

router.get("/", getBooks); // GET all books
router.get("/:id", getBookById); // GET single book
router.post("/", createBook); // CREATE book
router.put("/:id", updateBook); // UPDATE book
router.delete("/:id", deleteBook); // DELETE book

export default router;
