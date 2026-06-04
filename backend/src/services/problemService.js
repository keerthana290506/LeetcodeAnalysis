const axios = require("axios");

const getRecentSubmissions = async (username) => {
  const query = `
    query recentAcSubmissions($username: String!) {
      recentAcSubmissionList(username: $username) {
        title
        titleSlug
      }
    }
  `;

  const response = await axios.post(
    "https://leetcode.com/graphql",
    {
      query,
      variables: { username }
    }
  );

  return response.data.data.recentAcSubmissionList;
};

const getProblemTags = async (titleSlug) => {
  const query = `
    query questionData($titleSlug: String!) {
      question(titleSlug: $titleSlug) {
        title
        topicTags {
          name
        }
      }
    }
  `;

  const response = await axios.post(
    "https://leetcode.com/graphql",
    {
      query,
      variables: { titleSlug }
    }
  );

  return response.data.data.question;
};

module.exports = {
  getRecentSubmissions,
  getProblemTags
};