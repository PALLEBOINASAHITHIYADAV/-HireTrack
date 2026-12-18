
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },
        role: {
            type: String,
            required: [true, "Job role is required"],
            trim: true
        },
        location: {
            type: String,
            trim: true,
            default: "Not specified"
        },
        jobType: {
            type: String,
            enum: ["Full-time", "Internship", "Part-time", "Contract"],
            default: "Full-time"
        },
        status: {
            type: String,
            enum: ["Applied", "Interview", "Assessment", "Rejected", "Selected"],
            default: "Applied"
        },
        applicationDate: {
            type: Date,
            default: Date.now
        },
        jobLink: {
            type: String,
            trim: true,
            default: ""
        },
        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
