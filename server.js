import "dotenv/config"; // loads variables from .env into process.env
import express from "express";
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // parse JSON request bodies into req.body

app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

app.use(notFound); // no route matched
app.use(errorHandler); // must be last

// Connect to MongoDB first, then start the server
async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  }
}

start();
