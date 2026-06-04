const {
  getRecentSubmissions,
  getProblemTags
} = require("./problemService");

const analyzePatterns = async (username) => {

  const submissions =
    await getRecentSubmissions(username);

  const patternCount = {};

  for (const problem of submissions) {

    const details =
      await getProblemTags(problem.titleSlug);

    if (!details) continue;

    details.topicTags.forEach(tag => {

      if (!patternCount[tag.name]) {
        patternCount[tag.name] = 0;
      }

      patternCount[tag.name]++;
    });
  }

  const allPatterns = [
    "Array",
    "Hash Table",
    "Two Pointers",
    "Sliding Window",
    "Stack",
    "Queue",
    "Linked List",
    "Tree",
    "Binary Tree",
    "Binary Search Tree",
    "Heap",
    "Graph",
    "DFS",
    "BFS",
    "Greedy",
    "Backtracking",
    "Dynamic Programming",
    "Trie",
    "Union Find",
    "Binary Search"
  ];

  const strongPatterns = [];
  const weakPatterns = [];

  for (const pattern of allPatterns) {

    const count = patternCount[pattern] || 0;

    if (count >= 3) {
      strongPatterns.push(pattern);
    }

    if (count === 0) {
      weakPatterns.push(pattern);
    }
  }

  // Score based on solved submissions
  const solvedScore = Math.min(
    submissions.length * 2,
    50
  );

  // Score based on pattern coverage
  const patternScore =
    strongPatterns.length * 10;

  const readinessScore = Math.min(
    solvedScore + patternScore,
    100
  );

  let level = "Beginner";

  if (readinessScore > 40)
    level = "Intermediate";

  if (readinessScore > 70)
    level = "Advanced";

  if (readinessScore > 90)
    level = "Interview Ready";

  return {
    patternCount,
    strongPatterns,
    weakPatterns,
    readinessScore,
    level,
    recentProblemsAnalyzed: submissions.length
  };
};

module.exports = {
  analyzePatterns
};