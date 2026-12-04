import { cp, copyFile, readdir, unlink } from 'node:fs/promises';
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

const publishedAssets = new Set(await readdir(new URL('assets/', distribution)));
const assetDirectory = new URL('assets/', projectRoot);
for (const name of await readdir(assetDirectory).catch(() => [])) {
  if (/^index-[\w-]+\.(css|js)$/.test(name) && !publishedAssets.has(name)) {
    await unlink(new URL(name, assetDirectory));
  }
}

for (const directory of ['assets', 'images']) {
  await cp(
    new URL(`${directory}/`, distribution),
    new URL(`${directory}/`, projectRoot),
    { recursive: true, force: true },
  );
}

console.log(`Published GitHub Pages files to ${fileURLToPath(projectRoot)}`);
