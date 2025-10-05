import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  author: { type: String },
  rating: { type: Number },
  content: { type: String },
  created_at: { type: Date, default: Date.now },
});

// Prevent OverwriteModelError
const Review = mongoose.models.Review || mongoose.model("Review", reviewSchema);

export default Review;
