import mongoose from "mongoose";

const productDetailSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  description: { type: String },
  specs: { type: Object },
  ratings_avg: { type: Number },
  reviews_count: { type: Number },
});

// Prevent OverwriteModelError
const ProductDetail = mongoose.models.ProductDetail || mongoose.model("ProductDetail", productDetailSchema);

export default ProductDetail;
