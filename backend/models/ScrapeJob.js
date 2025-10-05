import mongoose from "mongoose";

const scrapeJobSchema = new mongoose.Schema({
  type: { type: String, required: true },
  status: { type: String, default: "pending" },
  started_at: { type: Date },
  finished_at: { type: Date },
  error: { type: String },
});

// Prevent OverwriteModelError
const ScrapeJob = mongoose.models.ScrapeJob || mongoose.model("ScrapeJob", scrapeJobSchema);

export default ScrapeJob;
