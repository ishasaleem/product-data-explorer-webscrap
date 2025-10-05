import express from "express";
import scrapeProducts from "../scrapers/scrapeProducts.js";
import Product from "../models/Product.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST to scrape products for a category
router.post("/scrape", async (req, res) => {
  try {
    const { categorySlug } = req.body;
    const products = await scrapeProducts(categorySlug);
    res.json({ message: "Products scraped successfully", products });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
