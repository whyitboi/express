import { Router } from "express";
import path from "node:path";
import { getAuthorsById } from "../controllers/authorController.js";

export const authorRouter = Router();

authorRouter.get("/", (req, res) => {
  console.log(res.statusCode);
  res.send("All authors");
});

authorRouter.get("/:authorId", getAuthorsById);
