const mongoose =
  require("mongoose");

const analysisSchema =
  new mongoose.Schema(
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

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