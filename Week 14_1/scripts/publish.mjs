import { cp, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projectRoot = new URL('../', import.meta.url);
const distribution = new URL('dist/', projectRoot);

for (const file of ['index.html', '404.html']) {
  await copyFile(new URL(file, distribution), new URL(file, projectRoot));
}

await cp(new URL('assets/', distribution), new URL('assets/', projectRoot), {
  recursive: true,
  force: true,
});

console.log(`Published GitHub Pages files to ${fileURLToPath(projectRoot)}`);
