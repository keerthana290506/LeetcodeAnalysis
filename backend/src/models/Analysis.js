const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true
    },

    readinessScore: Number,

    level: String,

    strongPatterns: [String],

    weakPatterns: [String],

    patternCount: Object
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.model(
    "Analysis",
    analysisSchema
  );