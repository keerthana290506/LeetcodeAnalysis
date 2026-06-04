const express = require("express");

const {
  getUserProfile
} = require("../controllers/leetcodeController");
const { getRecentSubmissions } = require("../controllers/leetcodeController");

const router = express.Router();

router.get("/:username", getUserProfile);
router.get("/:username/submissions", getRecentSubmissions);

module.exports = router;