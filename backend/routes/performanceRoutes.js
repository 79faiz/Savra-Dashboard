const express = require("express");
const router = express.Router();
const { getWeeklyPerformance } = require("../controllers/performanceController");

router.get("/performance/weekly", getWeeklyPerformance);

module.exports = router;