const scrapeProducts = require("./scrapers/scrapeProducts");

const categoryUrl = "https://www.worldofbooks.com/en-gb/books";

scrapeProducts(categoryUrl)
  .then((products) => {
    console.log("Products scraped:", products);
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
