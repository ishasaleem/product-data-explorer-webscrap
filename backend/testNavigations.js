// testNavigation.js
import scrapeNavigations from "./scrapers/scrapeNavigations.js";

scrapeNavigations()
  .then((navs) => {
    console.log("Navigation headings:", navs);
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
