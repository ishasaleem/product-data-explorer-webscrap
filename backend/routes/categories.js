import express from "express";
import scrapeCategories from "../scrapers/scrapeCategory.js";
import Category from "../models/Category.js";

const router = express.Router();

// GET all categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find().populate("navigation_id");
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST to scrape categories for a navigation
router.post("/scrape", async (req, res) => {
  try {
    const { navSlug } = req.body;
    const categories = await scrapeCategories(navSlug);
    res.json({ message: "Categories scraped successfully", categories });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
