const express = require("express");

const {
  getUserProfile
} = require("../controllers/leetcodeController");

const router = express.Router();

router.get("/:username", getUserProfile);

module.exports = router;