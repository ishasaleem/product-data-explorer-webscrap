import express from "express";
import scrapeSearch from "../scrapers/scrapeSearch.js";

const router = express.Router();

// GET search results from DB (optional)
router.get("/", (req, res) => {
  res.json({ message: "Search route ready" });
});

// POST to scrape search results
router.post("/scrape", async (req, res) => {
  try {
    const { query } = req.body;
    const results = await scrapeSearch(query);
    res.json({ message: "Search scraped successfully", results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
