const { analyzePatterns } = require("../services/patternService");
const { generateReport } = require("../services/reportService");

const getDashboard = async (req, res) => {
  try {
    const { username } = req.params;

    const analysis = await analyzePatterns(username);
    const report = await generateReport(username);

    res.status(200).json({
      success: true,
      username,

      readinessScore: analysis.readinessScore,
      level: analysis.level,

      strongPatterns: analysis.strongPatterns,
      weakPatterns: analysis.weakPatterns,

      recentProblemsAnalyzed:
        analysis.recentProblemsAnalyzed,

      interviewReadiness:
        report.interviewReadiness,

      faangReadiness:
        report.faangReadiness,

      estimatedInterviewScore:
        report.estimatedInterviewScore
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Dashboard generation failed"
    });
  }
};

module.exports = {
  getDashboard
};