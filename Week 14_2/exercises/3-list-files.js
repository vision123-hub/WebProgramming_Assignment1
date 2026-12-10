const fs = require('fs/promises');
const path = require('path');

async function listFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile());

  if (files.length === 0) {
    console.log('No files found in this directory.');
    return;
  }

  for (const file of files) {
    const filePath = path.join(directory, file.name);
    const details = await fs.stat(filePath);
    console.log(`${file.name}: ${details.size} bytes`);
  }
}

const directory = path.resolve(process.argv[2] || path.join(__dirname, '..'));

listFiles(directory).catch((error) => {
  console.error(`Could not list files: ${error.message}`);
  process.exitCode = 1;
});
