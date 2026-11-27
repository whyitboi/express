import { Router } from "express";
import { getBooksById } from "../controllers/booksController.js";

export const bookRouter = Router();

bookRouter.get("/book", (req, res) => {
  res.send("All books");
});
bookRouter.get("/book/:bookId", (req, res) => {
  const { bookId } = req.params;
  res.send(`Book ID: ${bookId}`);
});
bookRouter.get("/:bookRouter", getBooksById);
