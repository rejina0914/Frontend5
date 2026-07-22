const mongoose = require("mongoose");

const HabitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  frequency: {
    type: String,
    enum: ["Daily", "Weekly"],
    default: "Daily",
  },

  completions: {
    type: [Date],
    default: [],
  },

  userId: {
    type: String,
    default: "user1",
  },
});

module.exports = mongoose.model("Habit", HabitSchema);