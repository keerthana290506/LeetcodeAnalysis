const {
  getProfile
} = require("../services/leetcodeService");

const {
  analyzeUser
} = require("../services/patternService");

const getAnalysis =
  async (req, res) => {

  try {

    const { username } =
      req.params;

    const user =
      await getProfile(username);

    const stats =
      user.submitStatsGlobal
        .acSubmissionNum;

    const result =
      analyzeUser({
        easy: stats[1].count,
        medium: stats[2].count,
        hard: stats[3].count
      });

    res.status(200).json({
      success: true,
      username,
      ...result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        "Analysis failed"
    });
  }
};

module.exports = {
  getAnalysis
};