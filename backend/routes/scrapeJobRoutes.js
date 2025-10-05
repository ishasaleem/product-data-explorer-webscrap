const express = require("express");
const router = express.Router();
const scrapeJobController = require("../controllers/scrapeJobController");

// GET all scrape jobs
router.get("/", scrapeJobController.getAllScrapeJobs);

// POST a new scrape job
router.post("/", scrapeJobController.createScrapeJob);

module.exports = router;
