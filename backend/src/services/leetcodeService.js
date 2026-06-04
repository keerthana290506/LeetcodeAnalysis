const axios = require("axios");

const getProfile = async (username) => {
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username

        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }

        profile {
          ranking
        }

        userCalendar {
          streak
          totalActiveDays
        }
      }
    }
  `;

  const response = await axios.post(
    "https://leetcode.com/graphql",
    {
      query,
      variables: {
        username
      }
    }
  );

  return response.data.data.matchedUser;
};

module.exports = {
  getProfile
};