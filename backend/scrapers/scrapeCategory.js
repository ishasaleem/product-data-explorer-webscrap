import { chromium } from "playwright";
import mongoose from "mongoose";
import Category from "../models/Category.js";
import Navigation from "../models/Navigation.js";

mongoose.connect("mongodb://localhost:27017/product_data_explorer_1", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once("open", () => console.log("MongoDB connected (Category Scraper)"));

async function scrapeCategories(navSlug) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    const nav = await Navigation.findOne({ slug: navSlug });
    if (!nav) throw new Error("Navigation not found");

    await page.goto(nav.url, { timeout: 60000 });

    const categories = await page.$$eval(".category-list a", (links) =>
      links.map((link) => ({
        title: link.innerText.trim(),
        slug: link.getAttribute("href")?.split("/").pop(),
        url: link.href,
      }))
    );

    for (const cat of categories) {
      await Category.findOneAndUpdate(
        { slug: cat.slug },
        { ...cat, navigation_id: nav._id, last_scraped_at: new Date() },
        { upsert: true, new: true }
      );
    }

    console.log(`Categories for ${navSlug} saved`);
    return categories;
  } catch (err) {
    console.error(err);
    throw err;
  } finally {
    await browser.close();
    mongoose.connection.close();
  }
}

export default scrapeCategories;
