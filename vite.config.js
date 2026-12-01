import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';
import path from 'path';
import fs from 'fs';

const fixPugIndex = () => ({
  name: 'fix-pug-index',
  enforce: 'post',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === '/' || req.url === '/landing-nothing/' || req.url === '/landing-nothing') {
        req.url = '/landing-nothing/index.pug.html';
      }
      next();
    });
  },
  closeBundle() {
    const oldPath = path.resolve(import.meta.dirname, 'dist/index.pug.html');
    const newPath = path.resolve(import.meta.dirname, 'dist/index.html');
    if (fs.existsSync(oldPath)) {
      fs.renameSync(oldPath, newPath);
    }
  },
});

export default {
  base: process.env.VITE_BASE || '/landing-nothing/',
  plugins: [
    vituum({
      imports: {
        filenamePattern: {
          '+.css': [],
          '+.scss': [],
        },
      },
    }),
    pug({ root: './src', options: { doctype: 'html' } }),
    fixPugIndex(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets'),
    },
  },
};
