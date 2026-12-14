const Semester = require("../models/Semester");

async function initializeSemesters() {
  const operations = Array.from({ length: 8 }, (_, index) => {
    const semesterNumber = index + 1;
    return Semester.updateOne(
      { semesterNumber },
      {
        $setOnInsert: {
          semesterNumber,
          name: `Semester ${semesterNumber}`,
          description: `Academic semester ${semesterNumber}`,
          isActive: true
        }
      },
      { upsert: true }
    );
  });

  await Promise.all(operations);
}

module.exports = {
  initializeSemesters
};
