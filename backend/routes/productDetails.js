import express from "express";
import scrapeProductDetails from "../scrapers/scrapeProductDetail.js";
import ProductDetail from "../models/ProductDetail.js";

const router = express.Router();

// GET all product details
router.get("/", async (req, res) => {
  try {
    const details = await ProductDetail.find().populate("product_id");
    res.json(details);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST to scrape details for a product
router.post("/scrape", async (req, res) => {
  try {
    const { productId } = req.body;
    const data = await scrapeProductDetails(productId);
    res.json({ message: "Product details scraped successfully", data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
