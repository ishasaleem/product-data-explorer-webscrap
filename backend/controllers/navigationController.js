const scrapeNavigations = require("../scrapers/scrapeNavigations");

exports.getAllNavigations = async (req, res) => {
  try {
    const data = await scrapeNavigations();
    res.json({ headings: data });
  } catch (err) {
    console.error("Navigation scrape failed:", err);
    res.status(500).json({ error: "Failed to scrape navigations" });
  }
};
