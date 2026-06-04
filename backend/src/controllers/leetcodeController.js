const {
  getProfile
} = require("../services/leetcodeService");

const getUserProfile = async (req, res) => {
  try {

    const { username } = req.params;

    const user = await getProfile(username);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const stats =
      user.submitStatsGlobal.acSubmissionNum;

    res.status(200).json({
      success: true,

      username: user.username,

      ranking: user.profile.ranking,

      streak: user.userCalendar.streak,

      totalSolved: stats[0].count,

      easy: stats[1].count,

      medium: stats[2].count,

      hard: stats[3].count
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

module.exports = {
  getUserProfile
};