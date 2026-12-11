const fs = require('fs');
const path = require('path');

const {
  calculateAverage,
  calculateGrade
} = require('./grade-utils');

const studentsPath = path.join(__dirname, 'students.json');
const gradesPath = path.join(__dirname, 'grades.json');

try {
  const contents = fs.readFileSync(studentsPath, 'utf8');
  const students = JSON.parse(contents);

  if (!Array.isArray(students) || students.length === 0) {
    throw new TypeError('students.json must contain a non-empty student array.');
  }

  const results = students.map((student, index) => {
    if (!student || typeof student.name !== 'string' || !student.name.trim()) {
      throw new TypeError(`Student ${index + 1} must have a name.`);
    }
    const average = calculateAverage(student.scores);

    return {
      name: student.name.trim(),
      scores: [...student.scores],
      average: Number(average.toFixed(1)),
      grade: calculateGrade(average),
      passed: average >= 60
    };
  });

  const classAverage = students.reduce(
    (total, student) => total + calculateAverage(student.scores),
    0
  ) / students.length;

  const passingStudents = results.filter(
    (student) => student.passed
  );

  fs.writeFileSync(
    gradesPath,
    JSON.stringify(results, null, 2)
  );

  console.log('Student Grade Results');

  results.forEach((student) => {
    console.log(
      `${student.name}: Average ${student.average}, Grade ${student.grade}`
    );
  });

  console.log(`Class average: ${classAverage.toFixed(2)}`);
  console.log(`Passing students: ${passingStudents.length}`);

} catch (error) {
  console.error('Could not calculate grades:', error.message);
  process.exitCode = 1;
}
