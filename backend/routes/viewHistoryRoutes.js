import express from "express";
import ViewHistory from "../models/ViewHistory.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const view = new ViewHistory(req.body);
    await view.save();
    res.json(view);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save view history" });
  }
});

router.get("/", async (req, res) => {
  try {
    const history = await ViewHistory.find().sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch view history" });
  }
});

export default router;
