const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data.json');

console.log('Synchronous read:');
try {
  const contents = fs.readFileSync(dataPath, 'utf8');
  console.log(JSON.stringify(JSON.parse(contents), null, 2));
} catch (error) {
  console.error(`Could not read the data synchronously: ${error.message}`);
  process.exitCode = 1;
}

console.log('Asynchronous read:');
fs.readFile(dataPath, 'utf8', (error, contents) => {
  if (error) {
    console.error(`Could not read the data asynchronously: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  try {
    console.log(JSON.stringify(JSON.parse(contents), null, 2));
  } catch (parseError) {
    console.error(`The data file is not valid JSON: ${parseError.message}`);
    process.exitCode = 1;
  }
});

console.log('This line runs before the asynchronous read finishes.');
