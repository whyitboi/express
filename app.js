import express from "express";
import { authorRouter } from "./routes/authorRouter.js";
import { expressRouter } from "./routes/expressRouter.js";
import { bookRouter } from "./routes/bookRouter.js";
import { CustomNotFoundError } from "./errors/CustomNotFoundErrors.js";

const port = process.env.PORT_ENV ?? 8080;
const hostName = "localhost";
const app = express();

app.use("/author", authorRouter);
app.use("/book", bookRouter);
app.use("/", expressRouter);

app.listen(port, (error) => {
  if (error) throw new Error(error.message);
  console.log(`Server has started at ${hostName}:${port}`);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});
app.use((req, res) => {
  res.status(404);
  throw new CustomNotFoundError("Page not found");
});
