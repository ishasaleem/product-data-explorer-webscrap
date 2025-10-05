import { chromium } from "playwright";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import ProductDetail from "../models/ProductDetail.js";
import Review from "../models/Review.js";

mongoose.connect("mongodb://localhost:27017/product_data_explorer_1", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once("open", () => console.log("MongoDB connected (ProductDetails Scraper)"));

async function scrapeProductDetails(productId) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    const product = await Product.findById(productId);
    if (!product) throw new Error("Product not found");

    await page.goto(product.source_url, { timeout: 60000 });

    const details = await page.$eval(".product-details", (el) => ({
      description: el.querySelector(".description")?.innerText || "",
      specs: Array.from(el.querySelectorAll(".specs li")).reduce((acc, li) => {
        const [key, value] = li.innerText.split(":");
        if (key && value) acc[key.trim()] = value.trim();
        return acc;
      }, {}),
    }));

    const reviews = await page.$$eval(".review-item", (els) =>
      els.map((el) => ({
        author: el.querySelector(".review-author")?.innerText,
        rating: parseFloat(el.querySelector(".review-rating")?.innerText),
        text: el.querySelector(".review-text")?.innerText,
      }))
    );

    await ProductDetail.findOneAndUpdate(
      { product_id: product._id },
      { ...details },
      { upsert: true, new: true }
    );

    for (const rev of reviews) {
      await Review.findOneAndUpdate(
        { product_id: product._id, author: rev.author, text: rev.text },
        { ...rev, product_id: product._id },
        { upsert: true, new: true }
      );
    }

    console.log(`Details for product ${product.title} saved`);
    return { details, reviews };
  } catch (err) {
    console.error(err);
    throw err;
  } finally {
    await browser.close();
    mongoose.connection.close();
  }
}

export default scrapeProductDetails;
