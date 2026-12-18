
require("dotenv").config();

const mongoose = require("mongoose");
const request = require("supertest");
const express = require("express");

const Application = require("./models/Application");
const Interview = require("./models/Interview");
const interviewRoutes = require("./routes/interviewRoutes");

const app = express();

app.use(express.json());
app.use("/api/interviews", interviewRoutes);

jest.setTimeout(20000);

let applicationId;
let interviewId;

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI);
  }

  const application = await Application.create({
    company: "HireTrack Interview Test",
    role: "Software Developer Intern",
    location: "Remote",
    jobType: "Internship",
    status: "Interview"
  });

  applicationId = application._id;
});

afterAll(async () => {
  if (interviewId) {
    await Interview.findByIdAndDelete(interviewId);
  }

  if (applicationId) {
    await Application.findByIdAndDelete(applicationId);
  }

  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
});

describe("HireTrack Interview API Tests", () => {
  test("GET should return all interviews", async () => {
    const response = await request(app)
      .get("/api/interviews");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test("POST should reject missing required fields", async () => {
    const response = await request(app)
      .post("/api/interviews")
      .send({
        application: applicationId
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("POST should reject invalid interview mode", async () => {
    const response = await request(app)
      .post("/api/interviews")
      .send({
        application: applicationId,
        interviewDate: "2027-01-15",
        interviewTime: "10:00",
        round: "Technical Round",
        mode: "InvalidMode"
      });

    expect(response.statusCode).toBe(400);
  });

  test("POST should create an interview", async () => {
    const response = await request(app)
      .post("/api/interviews")
      .send({
        application: applicationId,
        interviewDate: "2027-01-15",
        interviewTime: "10:00",
        round: "Technical Round 1",
        mode: "Online",
        meetingLink: "https://meet.google.com/abc-defg-hij",
        interviewer: "Test Interviewer",
        status: "Scheduled",
        notes: "Test interview"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.round).toBe("Technical Round 1");

    interviewId = response.body.data._id;
  });

  test("PUT should update an interview", async () => {
    const response = await request(app)
      .put(`/api/interviews/${interviewId}`)
      .send({
        status: "Completed"
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe("Completed");
  });

  test("DELETE should remove an interview", async () => {
    const response = await request(app)
      .delete(`/api/interviews/${interviewId}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);

    interviewId = null;
  });

  test("DELETE should return 404 for a missing interview", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .delete(`/api/interviews/${fakeId}`);

    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
  });
});
