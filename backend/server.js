import express from "express";
import mongoose from "mongoose";
import cors from "cors"; // <-- import cors
import navigationRoutes from "./routes/navigations.js";
import categoryRoutes from "./routes/categories.js";
import productRoutes from "./routes/products.js";
import productDetailRoutes from "./routes/productDetails.js";
import searchRoutes from "./routes/search.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// CORS — must be before routes
app.use(cors({
  origin: "http://localhost:3000", // your Next.js frontend
  credentials: true
}));

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/product_data_explorer_1", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once("open", () => console.log("MongoDB connected"));

// Routes
app.use("/api/navigations", navigationRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/product-details", productDetailRoutes);
app.use("/api/search", searchRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
