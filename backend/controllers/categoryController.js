const scrapeCategories = require("../scrapers/scrapeCategory");

exports.getCategories = async (req, res) => {
  try {
    const slug = req.params.slug; // e.g. "books"
    const data = await scrapeCategories(slug);
    res.json({ categories: data });
  } catch (err) {
    console.error("Category scrape failed:", err);
    res.status(500).json({ error: "Failed to scrape categories" });
  }
};
