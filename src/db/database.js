const database = {
  students: [],
  classes: [],
  attendanceRecords: [],
  counters: {
    student: 1,
    class: 1,
    attendanceRecord: 1,
  },
};

function nextId(entityName) {
  const currentValue = database.counters[entityName];
  database.counters[entityName] += 1;
  return currentValue;
}

function resetDatabase() {
  database.students = [];
  database.classes = [];
  database.attendanceRecords = [];
  database.counters = {
    student: 1,
    class: 1,
    attendanceRecord: 1,
  };
}

module.exports = {
  database,
  nextId,
  resetDatabase,
};