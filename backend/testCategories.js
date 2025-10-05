const { scrapeCategories } = require("./scrapers/scrapeCategory");

(async () => {
  try {
    await scrapeCategories();
    console.log("Category scraping completed");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
