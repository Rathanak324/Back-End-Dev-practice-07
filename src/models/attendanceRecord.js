const { database, nextId } = require("../db/database");

class AttendanceRecord {
  constructor({ id, studentId, classId, date, status }) {
    this.id = id;
    this.studentId = studentId;
    this.classId = classId;
    this.date = date;
    this.status = status;
    this.createdAt = new Date().toISOString();
  }

  static create({ studentId, classId, date, status }) {
    const record = new AttendanceRecord({
      id: nextId("attendanceRecord"),
      studentId: Number(studentId),
      classId: Number(classId),
      date,
      status,
    });

    database.attendanceRecords.push(record);
    return record;
  }

  static findByStudentAndDate(studentId, date) {
    return (
      database.attendanceRecords.find(
        (record) => record.studentId === Number(studentId) && record.date === date
      ) || null
    );
  }

  static findAllByStudent(studentId) {
    return database.attendanceRecords.filter((record) => record.studentId === Number(studentId));
  }

  static findAllByClass(classId) {
    return database.attendanceRecords.filter((record) => record.classId === Number(classId));
  }

  static upsert({ studentId, classId, date, status }) {
    const existingRecord = AttendanceRecord.findByStudentAndDate(studentId, date);

    if (existingRecord) {
      existingRecord.classId = Number(classId);
      existingRecord.status = status;
      return existingRecord;
    }

    return AttendanceRecord.create({ studentId, classId, date, status });
  }
}

module.exports = AttendanceRecord;