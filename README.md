# Exercise 3 - Attendance Tracker

## Q1 - Models and properties

### Student
- `id`
- `name`
- `classId`
- `rollNumber`

### Class
- `id`
- `name`
- `teacherName`

### AttendanceRecord
- `id`
- `studentId`
- `classId`
- `date`
- `status`
- `createdAt`

## Q2 - Relationships

- `Class hasMany Student`
- `Student belongsTo Class`
- `Student hasMany AttendanceRecord`
- `Class hasMany AttendanceRecord`
- `AttendanceRecord belongsTo Student`
- `AttendanceRecord belongsTo Class`

This schema does not require a strict `hasOne` relationship for the attendance flow, because the core design is one class to many students and many attendance records.

## Q3 - Core functions

- `markAttendance(studentId, date, status)`
- `getAttendanceForStudentOnDate(studentId, date)`
- `listAttendanceForClass(classId)`
- `getAttendanceSummaryForStudent(studentId)`

## Q4 - REST API

- `POST /attendance?studentId=1&date=2025-06-17`
- `GET /attendance?studentId=1&date=2025-06-17`
- `GET /classes/:id/attendance`
- `GET /students/:id/attendance`

## Run

```bash
npm start
```

The server starts on `http://localhost:3000`.

Seed data includes 3 classes and 9 students total, with 3 students in each class.