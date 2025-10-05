import { chromium } from "playwright";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import Category from "../models/Category.js";

mongoose.connect("mongodb://localhost:27017/product_data_explorer_1", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once("open", () => console.log("MongoDB connected (Products Scraper)"));

async function scrapeProducts(categorySlug) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    const category = await Category.findOne({ slug: categorySlug });
    if (!category) throw new Error("Category not found");

    await page.goto(category.url, { timeout: 60000 });

    const products = await page.$$eval(".product-grid .product-item", (items) =>
      items.map((el) => ({
        source_id: el.getAttribute("data-product-id"),
        title: el.querySelector(".product-title")?.innerText.trim(),
        price: parseFloat(el.querySelector(".price")?.innerText.replace("£", "")),
        currency: "GBP",
        image_url: el.querySelector("img")?.src,
        source_url: el.querySelector("a")?.href,
      }))
    );

    for (const prod of products) {
      await Product.findOneAndUpdate(
        { source_id: prod.source_id },
        { ...prod, last_scraped_at: new Date() },
        { upsert: true, new: true }
      );
    }

    console.log(`Products for category ${categorySlug} saved`);
    return products;
  } catch (err) {
    console.error(err);
    throw err;
  } finally {
    await browser.close();
    mongoose.connection.close();
  }
}

export default scrapeProducts;
