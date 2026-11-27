import { getAllBooks, getBookByBookId, getBookByAuthor } from "../db";

import { CustomNotFoundError } from "../errors/CustomNotFoundErrors.js";
//import path from "node:path";

export async function getBooksById(req, res) {
  const { bookId } = req.params;

  const book = await getBookByBookId(Number(bookId));

  if (!book) {
    throw new CustomNotFoundError("Book not found");
    //res.status(404).sendFile(path.join(import.meta.dirname, "../404.html"));
    // return;
  }

  res.send(`Book Name: ${book.name}`);
}

export async function getBooksAll(req, res) {
  const books = await getAllBooks();
  if (!books) throw new CustomNotFoundError("No books found");
  res.send(
    `Book Name: ${books.map((book) => `${book.bookid} is titled ${book.name}`)}`,
  );
}
