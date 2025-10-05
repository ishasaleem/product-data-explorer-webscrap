const { scrapeProductDetails } = require("./scrapers/scrapeProductDetail");

(async () => {
  try {
    await scrapeProductDetails();
    console.log("Product detail scraping completed");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
