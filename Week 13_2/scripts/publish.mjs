import { cp, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projectRoot = new URL('../', import.meta.url);
const distribution = new URL('dist/', projectRoot);

await copyFile(
  new URL('index.html', distribution),
  new URL('index.html', projectRoot),
);
await copyFile(
  new URL('index.html', distribution),
  new URL('404.html', projectRoot),
);
await copyFile(
  new URL('favicon.svg', distribution),
  new URL('favicon.svg', projectRoot),
);

// Keep fingerprinted bundles from earlier publishes for cached GitHub Pages HTML.
for (const directory of ['assets', 'images']) {
  await cp(
    new URL(`${directory}/`, distribution),
    new URL(`${directory}/`, projectRoot),
    { recursive: true, force: true },
  );
}

console.log(`Published GitHub Pages files to ${fileURLToPath(projectRoot)}`);
