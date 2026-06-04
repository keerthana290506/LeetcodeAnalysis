const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const generateRoadmap = async (analysis) => {

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
  });
  const prompt = `
You are a senior FAANG DSA mentor.

Create a personalized roadmap for this user.

Profile:

Username: ${user.username}
Ranking: ${user.ranking}
Total Solved: ${user.totalSolved}
Easy: ${user.easy}
Medium: ${user.medium}
Hard: ${user.hard}

Pattern Analysis:

Strong Patterns:
${analysis.strongPatterns.join(", ")}

Weak Patterns:
${analysis.weakPatterns.join(", ")}

Readiness Score:
${analysis.readinessScore}

Level:
${analysis.level}

Recently Solved Problems:
${recentProblems.map(p => p.title).join(", ")}

Requirements:

1. Explain the user's current strengths.
2. Explain weaknesses.
3. Explain interview readiness.
4. Create a personalized 30-day roadmap.
5. Recommend daily topics.
6. Recommend LeetCode problems.
7. Mention FAANG preparation status.
8. Mention contest preparation tips.
9. Give a final mentor summary.

Return the response in clean markdown.
`;


  const result = await model.generateContent(prompt);

  return result.response.text();
};

module.exports = {
  generateRoadmap
};