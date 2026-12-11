const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'students.json');

try {
  const syncData = fs.readFileSync(filePath, 'utf8');
  const students = JSON.parse(syncData);

  console.log(
    '1. sync read finished:',
    students.length,
    'students'
  );
} catch (error) {
  console.error('Sync read failed:', error.message);
  process.exitCode = 1;
}

console.log(
  '2. this line ran while the async read was still going'
);

fs.readFile(filePath, 'utf8', (error, contents) => {
  if (error) {
    console.error('Async read failed:', error.message);
    process.exitCode = 1;
    return;
  }

  try {
    const students = JSON.parse(contents);

    console.log(
      '3. async read finished:',
      students[0].name,
      'is first'
    );
  } catch (parseError) {
    console.error('Invalid JSON:', parseError.message);
    process.exitCode = 1;
  }
});
