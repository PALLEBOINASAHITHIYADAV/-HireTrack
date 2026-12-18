
const express = require("express");
const router = express.Router();

const Interview = require("../models/Interview");

// GET all interviews
router.get("/", async (req, res) => {
  try {
    const interviews = await Interview.find()
      .populate("application")
      .sort({ interviewDate: 1 });

    res.status(200).json({
      success: true,
      count: interviews.length,
      data: interviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch interviews"
    });
  }
});

// CREATE interview
router.post("/", async (req, res) => {
  try {
    const interview = await Interview.create(req.body);

    const populatedInterview = await interview.populate("application");

    res.status(201).json({
      success: true,
      data: populatedInterview
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE interview
router.put("/:id", async (req, res) => {
  try {
    const interview = await Interview.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("application");

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found"
      });
    }

    res.status(200).json({
      success: true,
      data: interview
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// DELETE interview
router.delete("/:id", async (req, res) => {
  try {
    const interview = await Interview.findByIdAndDelete(req.params.id);

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Interview deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid interview ID"
    });
  }
});

module.exports = router;
