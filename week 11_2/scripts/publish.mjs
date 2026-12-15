import { cp, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projectRoot = new URL('../', import.meta.url);
const buildDirectory = new URL('build/', projectRoot);

for (const file of ['index.html', 'asset-manifest.json']) {
  await copyFile(new URL(file, buildDirectory), new URL(file, projectRoot));
}

await copyFile(
  new URL('profile-placeholder.svg', buildDirectory),
  new URL('profile-placeholder.svg', projectRoot),
);

await cp(new URL('static/', buildDirectory), new URL('static/', projectRoot), {
  recursive: true,
  force: true,
});

console.log(`Published Week 11_2 build to ${fileURLToPath(projectRoot)}`);
