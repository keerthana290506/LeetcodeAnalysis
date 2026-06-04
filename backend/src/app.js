const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
const leetcodeRoutes = require("./routes/leetcodeRoutes");

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DSA Pattern Analyzer API Running"
  });

});
app.use("/api/leetcode", leetcodeRoutes);

module.exports = app;