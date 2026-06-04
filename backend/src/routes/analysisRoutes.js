const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
  getPatternAnalysis,
  getAnalysisHistory
} = require("../controllers/analysisController");

const router = express.Router();

router.get(
  "/history/:username",
  authMiddleware,
  getAnalysisHistory
);

router.get(
  "/:username",
  getPatternAnalysis
);

module.exports = router;