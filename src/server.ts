import express from "express";
import morgan from "morgan";
import productRoutes from "./routes/products";

import rateLimitRoutes from "./routes/rateLimit";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    message: "API is running",
  });
});

app.use("/", rateLimitRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use("/", rateLimitRoutes);

app.use("/", productRoutes);