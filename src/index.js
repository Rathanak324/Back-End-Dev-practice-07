const express = require("express");
const Student = require("./models/student");
const SchoolClass = require("./models/class");
const {
  seedData,
  markAttendance,
  getAttendanceForStudentOnDate,
  listAttendanceForClass,
  getAttendanceSummaryForStudent,
} = require("./exercise");

const app = express();
const PORT = process.env.PORT || 3000;

seedData();

app.use(express.json());

app.get("/", (request, response) => {
  response.json({
    message: "Attendance Tracker API",
    endpoints: [
      "POST /attendance?studentId=1&date=2025-06-17",
      "GET /attendance?studentId=1&date=2025-06-17",
      "GET /classes/:id/attendance",
      "GET /students/:id/attendance",
    ],
  });
});

app.get("/students", (request, response) => {
  response.json(Student.findAll());
});

app.get("/classes", (request, response) => {
  response.json(SchoolClass.findAll());
});

app.post("/attendance", (request, response) => {
  try {
    const studentId = request.query.studentId ?? request.body.studentId;
    const date = request.query.date ?? request.body.date;
    const status = request.body.status ?? request.query.status;

    const attendance = markAttendance(studentId, date, status);

    response.status(201).json({
      message: "Attendance marked successfully",
      attendance,
    });
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

app.get("/attendance", (request, response) => {
  try {
    const studentId = request.query.studentId;
    const date = request.query.date;

    const attendance = getAttendanceForStudentOnDate(studentId, date);

    if (!attendance) {
      return response.status(404).json({ message: "Attendance record not found" });
    }

    return response.json(attendance);
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

app.get("/classes/:id/attendance", (request, response) => {
  try {
    const attendance = listAttendanceForClass(request.params.id);
    response.json(attendance);
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

app.get("/students/:id/attendance", (request, response) => {
  try {
    const summary = getAttendanceSummaryForStudent(request.params.id);
    response.json(summary);
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Attendance Tracker API is running on http://localhost:${PORT}`);
});

module.exports = app;