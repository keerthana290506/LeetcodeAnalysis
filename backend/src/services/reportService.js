const { analyzePatterns } = require("./patternService");

const generateReport = async (username) => {

  const analysis = await analyzePatterns(username);

  let interviewReadiness =
    "Beginner";

  let faangReadiness =
    "Not Ready";

  let estimatedInterviewScore =
    "3/10";

  if (analysis.readinessScore >= 40) {
    interviewReadiness =
      "Can clear basic coding rounds";

    estimatedInterviewScore =
      "5/10";
  }

  if (analysis.readinessScore >= 70) {
    interviewReadiness =
      "Can clear most OA rounds";

    faangReadiness =
      "Needs advanced practice";

    estimatedInterviewScore =
      "7.5/10";
  }

  if (analysis.readinessScore >= 90) {
    interviewReadiness =
      "Interview Ready";

    faangReadiness =
      "FAANG Ready";

    estimatedInterviewScore =
      "9/10";
  }

  return {
    readinessScore:
      analysis.readinessScore,

    level:
      analysis.level,

    strengths:
      analysis.strongPatterns,

    weaknesses:
      analysis.weakPatterns,

    interviewReadiness,

    faangReadiness,

    estimatedInterviewScore
  };
};

module.exports = {
  generateReport
};