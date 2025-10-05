import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  source_id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  price: { type: Number },
  currency: { type: String },
  image_url: { type: String },
  source_url: { type: String },
  last_scraped_at: { type: Date },
});

// Prevent OverwriteModelError
const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
