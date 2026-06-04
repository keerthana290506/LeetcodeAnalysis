const calculateReadiness =
  require("../utils/readinessCalculator");

const analyzeUser = (stats) => {

  const readiness =
    calculateReadiness(stats);

  const weaknesses = [];

  if (stats.hard < 20) {
    weaknesses.push("Hard Problems");
  }

  if (stats.medium < 100) {
    weaknesses.push("Medium Problems");
  }

  const recommendations = [
    "Dynamic Programming",
    "Graphs",
    "Backtracking"
  ];

  return {
    readinessScore:
      readiness.score,

    level:
      readiness.level,

    weaknesses,

    recommendations
  };
};

module.exports = {
  analyzeUser
};