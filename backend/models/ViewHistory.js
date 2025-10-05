import mongoose from "mongoose";

const viewHistorySchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  viewed_at: { type: Date, default: Date.now },
  user_ip: { type: String },
});

// Prevent OverwriteModelError
const ViewHistory = mongoose.models.ViewHistory || mongoose.model("ViewHistory", viewHistorySchema);

export default ViewHistory;
