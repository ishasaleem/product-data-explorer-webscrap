import express from "express";
import Navigation from "../models/Navigation.js";

const router = express.Router();

// ✅ GET all navigations (from DB)
router.get("/", async (req, res) => {
  try {
    const navs = await Navigation.find();
    res.json(navs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ SCRAPE and SAVE navigations
router.post("/scrape", async (req, res) => {
  try {
    // 👇 Replace this with your real scraper later
    const scraped = [
      { title: "Fiction", slug: "fiction" },
      { title: "Science", slug: "science" },
      { title: "History", slug: "history" }
    ];

    const saved = [];
    for (const nav of scraped) {
      const doc = await Navigation.findOneAndUpdate(
        { slug: nav.slug },   // if slug exists → update
        nav,                  // new data
        { upsert: true, new: true }
      );
      saved.push(doc);
    }

    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
