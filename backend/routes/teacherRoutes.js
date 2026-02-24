const express = require("express");
const router = express.Router();

const {
  getTeachers,
  getTeacherList,
  getTeacherStats,
  getTeacherActivities,
  getTeacherTrends
} = require("../controllers/teacherController");

// Get all teachers (full list)
router.get("/teachers", getTeachers);

// Get teacher names only (dropdown)
router.get("/teachers/list", getTeacherList);

// Teacher stats (activities count)
router.get("/teacher/:id/stats", getTeacherStats);

// Teacher recent activities  (THIS IS ENOUGH)
router.get("/teacher/:id/activities", getTeacherActivities);

// Teacher activity trends
router.get("/teacher/:id/trends", getTeacherTrends);

module.exports = router;