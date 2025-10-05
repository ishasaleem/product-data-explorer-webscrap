// scrapers/scrapeNavigation.js
import { chromium } from "playwright";
import mongoose from "mongoose";
import Navigation from "../models/Navigation.js"; // note .js

// Connect DB
mongoose.connect("mongodb://localhost:27017/product_data_explorer_1", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once("open", () => console.log("MongoDB connected (Scraper)"));

async function scrapeNavigations() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto("https://www.worldofbooks.com/en-gb", { timeout: 60000 });

    const headings = await page.$$eval("nav ul li a", (links) =>
      links
        .map((link) => ({
          title: link.innerText.trim(),
          slug: link.getAttribute("href")?.replace("/en-gb/", "").replace("/", ""),
          url: link.href,
        }))
        .filter((h) => h.title && h.slug)
    );

    for (const nav of headings) {
      await Navigation.findOneAndUpdate(
        { slug: nav.slug },
        { ...nav, last_scraped_at: new Date() },
        { upsert: true, new: true }
      );
    }

    console.log("Navigation headings saved to DB");
    return headings;
  } catch (err) {
    console.error("Error scraping navigations:", err);
    throw err;
  } finally {
    await browser.close();
    mongoose.connection.close();
  }
}

export default scrapeNavigations;
