const fs = require('fs/promises');
const path = require('path');

async function readJson(filePath) {
  let contents;

  try {
    contents = await fs.readFile(filePath, 'utf8');
  } catch (error) {
    throw new Error(`Could not read ${path.basename(filePath)}: ${error.message}`);
  }

  try {
    return JSON.parse(contents);
  } catch (error) {
    throw new Error(`${path.basename(filePath)} contains invalid JSON: ${error.message}`);
  }
}

const filePath = path.resolve(
  process.argv[2] || path.join(__dirname, '..', 'data.json'),
);

readJson(filePath)
  .then((data) => {
    console.log('JSON data loaded successfully:');
    console.log(JSON.stringify(data, null, 2));
  })
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
