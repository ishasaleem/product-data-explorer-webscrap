// controllers/scrapeJobController.js
const ScrapeJob = require("../models/ScrapeJob");

const getAllScrapeJobs = async (req, res) => {
  try {
    const jobs = await ScrapeJob.find();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createScrapeJob = async (req, res) => {
  try {
    const job = new ScrapeJob(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getAllScrapeJobs, createScrapeJob };
