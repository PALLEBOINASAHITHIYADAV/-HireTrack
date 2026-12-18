
const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: [true, "Please select a job application"]
    },

    interviewDate: {
      type: Date,
      required: [true, "Interview date is required"]
    },

    interviewTime: {
      type: String,
      required: [true, "Interview time is required"],
      trim: true
    },

    round: {
      type: String,
      required: [true, "Interview round is required"],
      trim: true,
      maxlength: 100
    },

    mode: {
      type: String,
      enum: ["Online", "Offline", "Phone"],
      default: "Online"
    },

    meetingLink: {
      type: String,
      trim: true,
      default: ""
    },

    interviewer: {
      type: String,
      trim: true,
      default: ""
    },

    status: {
      type: String,
      enum: ["Scheduled", "Completed", "Cancelled"],
      default: "Scheduled"
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interview", interviewSchema);
