const mongoose = require("mongoose");

const ExerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  focus_area: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  muscles_targeted: {
    type: [String],
    required: true,
  },

  intensity: {
    High: {
      sets: {
        type: Number,
      },
      reps: {
        type: Number,
        default: 0,
      },
      duration: {
        type: Number,
        default: 0,
      },
    },
    Moderate: {
      sets: {
        type: Number,
      },
      reps: {
        type: Number,
        default: 0,
      },
      duration: {
        type: Number,
        default: 0,
      },
    },
    Low: {
      sets: {
        type: Number,
      },
      reps: {
        type: Number,
        default: 0,
      },
      duration: {
        type: Number,
        default: 0,
      },
    },
  },

  difficulty: {
    type: String,
    required: true,
  },
  equipment: {
    type: [String],
    default: [],
  },
  location: {
    type: [String],
    default: [],
  },
  instructions: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Exercise", ExerciseSchema);
