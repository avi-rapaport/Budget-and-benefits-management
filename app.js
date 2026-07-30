import "dotenv/config";
import express from "express";
import { router as benefitsRouter } from "./routes/benefits.routes.js";
import { router as budgetsTransactionsRouter } from "./routes/budgets&transactions.routes.js";
import { errorHandler } from "./middleware.js";

const PORT = process.env.PORT;

const app = express();

app.use(express.json());

app.use("/soldiers", benefitsRouter);
app.use("/budget", budgetsTransactionsRouter);

app.use((req, res) => {
  res.status(404).json(`Route ${req.url} with ${req.method} method not found!`);
});

app.use(errorHandler);

const server = app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}...`);
});
