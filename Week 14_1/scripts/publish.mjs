import { cp, copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projectRoot = new URL('../', import.meta.url);
const distribution = new URL('dist/', projectRoot);

for (const file of ['index.html', '404.html']) {
  await copyFile(new URL(file, distribution), new URL(file, projectRoot));
}

// Give the two named Week 14_1 routes real Pages entry points. Without these
// directories, direct visits depend on GitHub Pages' site-level 404 redirect.
for (const route of ['code-challenge', 'exercises']) {
  const routeDirectory = new URL(`${route}/`, projectRoot);
  await mkdir(routeDirectory, { recursive: true });
  await copyFile(
    new URL('index.html', distribution),
    new URL('index.html', routeDirectory),
  );
}

await cp(new URL('assets/', distribution), new URL('assets/', projectRoot), {
  recursive: true,
  force: true,
});

console.log(`Published GitHub Pages files to ${fileURLToPath(projectRoot)}`);
