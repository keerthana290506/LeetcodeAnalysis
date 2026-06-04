const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
const leetcodeRoutes = require("./routes/leetcodeRoutes");
const analysisRoutes = require("./routes/analysisRoutes");

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DSA Pattern Analyzer API Running"
  });

});
app.use("/api/leetcode", leetcodeRoutes);
app.use("/api/analysis", analysisRoutes);

module.exports = app;