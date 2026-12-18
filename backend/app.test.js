
require("dotenv").config();

const mongoose = require("mongoose");
const request = require("supertest");
const express = require("express");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

app.use(express.json());
app.use("/api/applications", applicationRoutes);

jest.setTimeout(20000);

let applicationId;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
});

afterAll(async () => {
  if (applicationId) {
    await mongoose.connection.collection("applications").deleteOne({
      _id: new mongoose.Types.ObjectId(applicationId)
    });
  }

  await mongoose.disconnect();
});

describe("HireTrack API Tests", () => {

  test("GET should return all applications", async () => {
    const response = await request(app)
      .get("/api/applications");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test("POST should reject missing company and role", async () => {
    const response = await request(app)
      .post("/api/applications")
      .send({
        company: "",
        role: ""
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("POST should reject invalid status", async () => {
    const response = await request(app)
      .post("/api/applications")
      .send({
        company: "Test Company",
        role: "Software Engineer",
        status: "InvalidStatus"
      });

    expect(response.statusCode).toBe(400);
  });

  test("POST should create a new application", async () => {
    const response = await request(app)
      .post("/api/applications")
      .send({
        company: "HireTrack Test Company",
        role: "Software Developer Intern",
        location: "Remote",
        jobType: "Internship",
        status: "Applied"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.company).toBe("HireTrack Test Company");

    applicationId = response.body.data._id;
  });

  test("PUT should update an application", async () => {
    const response = await request(app)
      .put(`/api/applications/${applicationId}`)
      .send({
        status: "Interview"
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe("Interview");
  });

  test("DELETE should remove an application", async () => {
    const response = await request(app)
      .delete(`/api/applications/${applicationId}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);

    applicationId = null;
  });

  test("DELETE should return 404 for a missing application", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .delete(`/api/applications/${fakeId}`);

    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
  });

});
