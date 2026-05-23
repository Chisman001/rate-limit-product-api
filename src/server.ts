import express from "express";
import morgan from "morgan";

import rateLimitRoutes from "./routes/rateLimit";
import productRoutes from "./routes/products";

import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

app.use((err: any, req: any, res: any, next: any) => {
  if (err instanceof SyntaxError) {
    return res.status(400).json({
      error: "Invalid JSON",
    });
  }

  next();
});

app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    message: "API is running",
  });
});

app.use("/", rateLimitRoutes);

app.use("/", productRoutes);

app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});