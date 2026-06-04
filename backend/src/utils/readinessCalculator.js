const calculateReadiness = ({ easy, medium, hard }) => {

  const score =
    easy * 1 +
    medium * 2 +
    hard * 4;

  let level = "";

  if (score >= 300) {
    level = "Interview Ready";
  } else if (score >= 150) {
    level = "Intermediate";
  } else {
    level = "Beginner";
  }

  return {
    score,
    level
  };
};

module.exports = calculateReadiness;