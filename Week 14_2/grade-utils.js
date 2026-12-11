function calculateAverage(scores) {
  if (!Array.isArray(scores) || scores.length !== 3) {
    throw new TypeError('Each student must have exactly three scores.');
  }
  if (scores.some((score) => typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 100)) {
    throw new RangeError('Each score must be a number from 0 to 100.');
  }
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

function calculateGrade(average) {
  if (!Number.isFinite(average) || average < 0 || average > 100) {
    throw new RangeError('Average must be a number from 0 to 100.');
  }
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
}

module.exports = {
  calculateAverage,
  calculateGrade
};
