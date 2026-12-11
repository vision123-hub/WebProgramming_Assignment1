const fs = require('fs/promises');
const path = require('path');

async function readJson(filePath) {
  try {
    const contents = await fs.readFile(filePath, 'utf8');
    return JSON.parse(contents);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(
        `file not found: ${path.basename(filePath)}`
      );
    }

    if (error instanceof SyntaxError) {
      throw new Error(
        `invalid JSON (${error.name})`
      );
    }

    throw error;
  }
}

async function checkFile(filePath) {
  try {
    const data = await readJson(filePath);

    const itemCount = Array.isArray(data)
      ? data.length
      : Object.keys(data).length;

    console.log(
      `${path.relative(process.cwd(), filePath)}  ok, ${itemCount} items`
    );
  } catch (error) {
    console.log(
      `${path.relative(process.cwd(), filePath)}  failed: ${error.message}`
    );
  }
}

async function main() {
  const baseDirectory = path.join(__dirname, '..');

  await checkFile(
    path.join(baseDirectory, 'students.json')
  );

  await checkFile(
    path.join(baseDirectory, 'missing.json')
  );

  await checkFile(
    path.join(baseDirectory, 'broken.json')
  );
}

main();
