const express = require("express");

const {
  getDashboard
} = require("../controllers/dashboardController");

const router = express.Router();

router.get("/:username", getDashboard);

module.exports = router;