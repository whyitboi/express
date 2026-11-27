import { getAllBooks, getBookByBookId, getAllAuthors } from "../db.js";
import { CustomNotFoundError } from "../errors/CustomNotFoundErrors.js";
//import path from "node:path";

export async function getBooksById(req, res) {
  const { bookId } = req.params;
  const book = await getBookByBookId(Number(bookId));

  if (!book) {
    throw new CustomNotFoundError("Book not found");
  }
  res.send(`Book Name: ${book.name}`);
}

export async function getBooksAll(req, res) {
  const books = await getAllBooks();
  const authors = await getAllAuthors();
  if (!books) throw new CustomNotFoundError("No books found");
  res.send(
    `${books.map((book) => `${book.name} by ${authors[book.authorid - 1].name}`)}`,
  );
}
