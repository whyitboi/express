import express from "express";
import { authorRouter } from "./routes/authorRouter.js";
import { expressRouter } from "./routes/expressRouter.js";

const port = process.env.PORT_ENV ?? 8080;
const hostName = "localhost";
const app = express();

app.use("/", expressRouter);
app.use("/author", authorRouter);

app.listen(port, (error) => {
  if (error) throw new Error(error.message);
  console.log(`Server has started at ${hostName}:${port}`);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});
