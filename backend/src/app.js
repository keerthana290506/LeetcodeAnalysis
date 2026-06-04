const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
const leetcodeRoutes = require("./routes/leetcodeRoutes");
const analysisRoutes = require("./routes/analysisRoutes");
const roadmapRoutes = require("./routes/roadmapRoutes");
const reportRoutes = require("./routes/reportRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const authRoutes = require("./routes/authRoutes");
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DSA Pattern Analyzer API Running"
  });

});
app.use("/api/leetcode", leetcodeRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/report",reportRoutes);
app.use("/api/dashboard",dashboardRoutes);
app.use("/api/auth",authRoutes);

module.exports = app;