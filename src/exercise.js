const Student = require("./models/student");
const SchoolClass = require("./models/class");
const AttendanceRecord = require("./models/attendanceRecord");
const { resetDatabase } = require("./db/database");

function normalizeDate(dateInput) {
  if (!dateInput || typeof dateInput !== "string") {
    return null;
  }

  const parsedDate = new Date(dateInput);
  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return parsedDate.toISOString().slice(0, 10);
}

function serializeRecord(record) {
  if (!record) {
    return null;
  }

  const student = Student.findById(record.studentId);
  const schoolClass = SchoolClass.findById(record.classId);

  return {
    id: record.id,
    studentId: record.studentId,
    studentName: student ? student.name : null,
    classId: record.classId,
    className: schoolClass ? schoolClass.name : null,
    date: record.date,
    status: record.status,
    createdAt: record.createdAt,
  };
}

function seedData() {
  resetDatabase();

  const classA = SchoolClass.create({
    name: "Grade 2A",
    teacherName: "Ms. Dara",
  });

  const classB = SchoolClass.create({
    name: "Grade 2B",
    teacherName: "Mr. Vann",
  });

  const classC = SchoolClass.create({
    name: "Grade 2C",
    teacherName: "Ms. Sreymom",
  });

  const students = [
    Student.create({ name: "Sokha", classId: classA.id, rollNumber: 1 }),
    Student.create({ name: "Sophea", classId: classA.id, rollNumber: 2 }),
    Student.create({ name: "Sovanna", classId: classA.id, rollNumber: 3 }),
    Student.create({ name: "Davy", classId: classB.id, rollNumber: 1 }),
    Student.create({ name: "Lina", classId: classB.id, rollNumber: 2 }),
    Student.create({ name: "Rithy", classId: classB.id, rollNumber: 3 }),
    Student.create({ name: "Chantha", classId: classC.id, rollNumber: 1 }),
    Student.create({ name: "Pich", classId: classC.id, rollNumber: 2 }),
    Student.create({ name: "Nika", classId: classC.id, rollNumber: 3 }),
  ];

  AttendanceRecord.create({
    studentId: students[0].id,
    classId: classA.id,
    date: "2025-06-17",
    status: "present",
  });
  AttendanceRecord.create({
    studentId: students[1].id,
    classId: classA.id,
    date: "2025-06-17",
    status: "late",
  });
  AttendanceRecord.create({
    studentId: students[2].id,
    classId: classA.id,
    date: "2025-06-17",
    status: "present",
  });
  AttendanceRecord.create({
    studentId: students[3].id,
    classId: classB.id,
    date: "2025-06-17",
    status: "absent",
  });
  AttendanceRecord.create({
    studentId: students[4].id,
    classId: classB.id,
    date: "2025-06-17",
    status: "present",
  });
  AttendanceRecord.create({
    studentId: students[5].id,
    classId: classB.id,
    date: "2025-06-17",
    status: "late",
  });
  AttendanceRecord.create({
    studentId: students[6].id,
    classId: classC.id,
    date: "2025-06-17",
    status: "present",
  });
  AttendanceRecord.create({
    studentId: students[7].id,
    classId: classC.id,
    date: "2025-06-17",
    status: "absent",
  });
  AttendanceRecord.create({
    studentId: students[8].id,
    classId: classC.id,
    date: "2025-06-17",
    status: "present",
  });

  return { classes: [classA, classB, classC], students };
}

function markAttendance(studentId, date, status = "present") {
  const student = Student.findById(studentId);
  if (!student) {
    throw new Error("Student not found");
  }

  const schoolClass = SchoolClass.findById(student.classId);
  if (!schoolClass) {
    throw new Error("Class not found for the student");
  }

  const normalizedDate = normalizeDate(date);
  if (!normalizedDate) {
    throw new Error("Invalid date format. Use YYYY-MM-DD");
  }

  const allowedStatuses = ["present", "absent", "late"];
  const normalizedStatus = String(status || "present").toLowerCase();

  if (!allowedStatuses.includes(normalizedStatus)) {
    throw new Error("Invalid status. Use present, absent, or late");
  }

  const record = AttendanceRecord.upsert({
    studentId: student.id,
    classId: schoolClass.id,
    date: normalizedDate,
    status: normalizedStatus,
  });

  return serializeRecord(record);
}

function getAttendanceForStudentOnDate(studentId, date) {
  const normalizedDate = normalizeDate(date);
  if (!normalizedDate) {
    throw new Error("Invalid date format. Use YYYY-MM-DD");
  }

  const student = Student.findById(studentId);
  if (!student) {
    throw new Error("Student not found");
  }

  return serializeRecord(AttendanceRecord.findByStudentAndDate(student.id, normalizedDate));
}

function listAttendanceForClass(classId) {
  const schoolClass = SchoolClass.findById(classId);
  if (!schoolClass) {
    throw new Error("Class not found");
  }

  const students = schoolClass.getStudents().sort((left, right) => left.rollNumber - right.rollNumber);
  const records = schoolClass.getAttendanceRecords();

  return students.map((student) => {
    const studentRecords = records
      .filter((record) => record.studentId === student.id)
      .sort((left, right) => left.date.localeCompare(right.date));

    return {
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      records: studentRecords.map(serializeRecord),
    };
  });
}

function getAttendanceSummaryForStudent(studentId) {
  const student = Student.findById(studentId);
  if (!student) {
    throw new Error("Student not found");
  }

  const records = AttendanceRecord.findAllByStudent(student.id);
  const summary = {
    totalRecords: records.length,
    present: 0,
    absent: 0,
    late: 0,
  };

  for (const record of records) {
    summary[record.status] += 1;
  }

  summary.attendanceRate = summary.totalRecords === 0 ? 0 : Number(((summary.present / summary.totalRecords) * 100).toFixed(2));

  return {
    studentId: student.id,
    studentName: student.name,
    classId: student.classId,
    className: student.getClass() ? student.getClass().name : null,
    summary,
    records: records.sort((left, right) => left.date.localeCompare(right.date)).map(serializeRecord),
  };
}

module.exports = {
  seedData,
  markAttendance,
  getAttendanceForStudentOnDate,
  listAttendanceForClass,
  getAttendanceSummaryForStudent,
  normalizeDate,
  serializeRecord,
};