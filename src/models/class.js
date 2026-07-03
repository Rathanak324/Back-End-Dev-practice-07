const { database, nextId } = require("../db/database");

class SchoolClass {
  constructor({ id, name, teacherName }) {
    this.id = id;
    this.name = name;
    this.teacherName = teacherName;
  }

  static create({ name, teacherName }) {
    const schoolClass = new SchoolClass({
      id: nextId("class"),
      name,
      teacherName,
    });

    database.classes.push(schoolClass);
    return schoolClass;
  }

  static findById(id) {
    return database.classes.find((schoolClass) => schoolClass.id === Number(id)) || null;
  }

  static findAll() {
    return [...database.classes];
  }

  getStudents() {
    return database.students.filter((student) => student.classId === this.id);
  }

  getAttendanceRecords() {
    return database.attendanceRecords.filter((record) => record.classId === this.id);
  }
}

module.exports = SchoolClass;