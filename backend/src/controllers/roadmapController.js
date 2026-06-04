const {
  analyzePatterns
} = require("../services/patternService");

const {
  generateRoadmap
} = require("../services/geminiService");

const Roadmap =
  require("../models/Roadmap");

const getRoadmap = async (req, res) => {

  try {

    const { username } = req.params;

    // Check if roadmap already exists
    const existingRoadmap =
      await Roadmap.findOne({
        username
      });

    if (existingRoadmap) {

      return res.status(200).json({
        success: true,
        cached: true,
        username,
        roadmap:
          existingRoadmap.roadmap
      });
    }

    // Generate analysis
    const analysis =
      await analyzePatterns(username);

    // Generate roadmap using Gemini
    const roadmap =
      await generateRoadmap(
        analysis
      );

    // Save roadmap in MongoDB
    await Roadmap.create({

      username,

      roadmap

    });

    res.status(200).json({
      success: true,
      cached: false,
      username,
      roadmap
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Roadmap generation failed"
    });
  }
};

module.exports = {
  getRoadmap
};