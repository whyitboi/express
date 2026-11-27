import { Router } from "express";
import path from "node:path";
import { getAuthorsById } from "../controllers/authorController.js";

export const authorRouter = Router();

authorRouter.get("/author", (req, res) => {
  console.log(res.statusCode);
  res.send("All authors");
});
authorRouter.get("/author/:authorId", (req, res) => {
  const { authorId } = req.params;
  res.send(`Author ID: ${authorId}`);
});
authorRouter.get("/:authorId", getAuthorsById);
