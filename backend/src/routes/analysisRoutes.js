const express =
  require("express");

const {getPatternAnalysis} = require("../controllers/analysisController");

const router =
  express.Router();

router.get(
  "/:username",
  getPatternAnalysis
);

module.exports = router;