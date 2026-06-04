const Analysis = require("../models/Analysis");

const {
  analyzePatterns
} = require("../services/patternService");

const getPatternAnalysis = async (req, res) => {

  try {

    const { username } = req.params;

    // Check if analysis already exists
    const existingAnalysis =
      await Analysis.findOne({ username });

    if (existingAnalysis) {

      return res.status(200).json({
        success: true,
        cached: true,
        username,
        patterns: existingAnalysis
      });
    }

    // Generate fresh analysis
    const patterns =
      await analyzePatterns(username);

    // Save to MongoDB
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
      cached: false,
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

module.exports = {
  getPatternAnalysis
};