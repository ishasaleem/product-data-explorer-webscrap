// controllers/viewHistoryController.js
const ViewHistory = require("../models/ViewHistory");

const getAllViewHistories = async (req, res) => {
  try {
    const histories = await ViewHistory.find();
    res.json(histories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createViewHistory = async (req, res) => {
  try {
    const history = new ViewHistory(req.body);
    await history.save();
    res.status(201).json(history);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getAllViewHistories, createViewHistory };
