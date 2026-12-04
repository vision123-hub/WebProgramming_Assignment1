import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const deploymentBase = '/WebProgramming_Assignment1/Week%2013_2/';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? deploymentBase : '/',
  root: `${projectRoot}src`,
  publicDir: `${projectRoot}public`,
  plugins: [react()],
  build: {
    outDir: `${projectRoot}dist`,
    emptyOutDir: true,
  },
}));
