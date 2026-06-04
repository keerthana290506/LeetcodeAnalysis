const mongoose = require("mongoose");

const roadmapSchema = new mongoose.Schema({

  username: {
    type: String,
    required: true,
    unique: true
  },

  roadmap: {
    type: String,
    required: true
  }

}, {
  timestamps: true
});

module.exports =
  mongoose.model(
    "Roadmap",
    roadmapSchema
  );