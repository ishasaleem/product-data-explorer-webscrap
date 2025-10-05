import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  navigation_id: { type: mongoose.Schema.Types.ObjectId, ref: "Navigation", required: true },
  parent_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  product_count: { type: Number, default: 0 },
  last_scraped_at: { type: Date },
});

const Category = mongoose.model("Category", categorySchema);
export default Category;
