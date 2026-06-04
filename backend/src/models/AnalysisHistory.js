const mongoose = require("mongoose");

const analysisHistorySchema =
  new mongoose.Schema(
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

      leetcodeUsername: {
        type: String,
        required: true
      },

      readinessScore: {
        type: Number,
        required: true
      },

      level: {
        type: String,
        required: true
      },

      strongPatterns: [String],

      weakPatterns: [String]
    },
    {
      timestamps: true
    }
  );

module.exports =
  mongoose.model(
    "AnalysisHistory",
    analysisHistorySchema
  );