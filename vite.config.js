import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/goit-js-hw-10/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        timer: resolve(__dirname, 'src/01-timer.html'),
        snackbar: resolve(__dirname, 'src/02-snackbar.html'),
      },
    },
  },
});