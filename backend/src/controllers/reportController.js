const {
  generateReport
} = require("../services/reportService");

const getReport = async (req, res) => {

  try {

    const { username } = req.params;

    const report =
      await generateReport(username);

    res.status(200).json({
      success: true,
      username,
      report
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate report"
    });
  }
};

module.exports = {
  getReport
};