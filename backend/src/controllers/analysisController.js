const Analysis = require("../models/Analysis");

const {
  analyzePatterns
} = require("../services/patternService");

const getPatternAnalysis = async (req, res) => {

  try {

    const { username } = req.params;

    const patterns =
      await analyzePatterns(username);

    // Save every analysis attempt
    await Analysis.create({

      username,

      readinessScore:
        patterns.readinessScore,

      level:
        patterns.level,

      strongPatterns:
        patterns.strongPatterns,

      weakPatterns:
        patterns.weakPatterns,

      patternCount:
        patterns.patternCount

    });

    res.status(200).json({
      success: true,
      username,
      patterns
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Analysis failed"
    });

  }

};

const getAnalysisHistory = async (req, res) => {

  try {

    const { username } = req.params;

    const history =
      await Analysis
        .find({ username })
        .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      username,
      totalAnalyses:
        history.length,
      history
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch history"
    });

  }

};

module.exports = {
  getPatternAnalysis,
  getAnalysisHistory
};