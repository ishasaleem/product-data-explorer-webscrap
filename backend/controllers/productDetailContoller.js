const scrapeProductDetail = require("../scrapers/scrapeProductDetail");

exports.getProductDetail = async (req, res) => {
  try {
    const id = req.params.id; // product slug or sku
    const data = await scrapeProductDetail(id);
    res.json({ product: data });
  } catch (err) {
    console.error("Product detail scrape failed:", err);
    res.status(500).json({ error: "Failed to scrape product detail" });
  }
};
