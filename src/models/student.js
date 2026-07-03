const { database, nextId } = require("../db/database");

class Student {
  constructor({ id, name, classId, rollNumber }) {
    this.id = id;
    this.name = name;
    this.classId = classId;
    this.rollNumber = rollNumber;
  }

  static create({ name, classId, rollNumber }) {
    const student = new Student({
      id: nextId("student"),
      name,
      classId: Number(classId),
      rollNumber,
    });

    database.students.push(student);
    return student;
  }

  static findById(id) {
    return database.students.find((student) => student.id === Number(id)) || null;
  }

  static findAll() {
    return [...database.students];
  }

  getClass() {
    return database.classes.find((schoolClass) => schoolClass.id === this.classId) || null;
  }

  getAttendanceRecords() {
    return database.attendanceRecords.filter((record) => record.studentId === this.id);
  }
}

module.exports = Student;