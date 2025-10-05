const scrapeProducts = require("../scrapers/productListScraper");

exports.getProducts = async (req, res) => {
  try {
    const slug = req.params.slug;   // category slug (e.g. "books")
    const page = req.query.page || 1; // support ?page=2
    const data = await scrapeProducts(slug, page);
    res.json({ products: data });
  } catch (err) {
    console.error("Product scrape failed:", err);
    res.status(500).json({ error: "Failed to scrape products" });
  }
};
