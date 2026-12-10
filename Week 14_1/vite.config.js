import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/WebProgramming_Assignment1/Week%2014_1/' : '/',
  root: `${projectRoot}src`,
  publicDir: `${projectRoot}public`,
  plugins: [react()],
  build: {
    outDir: `${projectRoot}dist`,
    emptyOutDir: true,
  },
}));
