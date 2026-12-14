import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function renameEntryHtmlPlugin(targetHtmlName) {
  return {
    name: 'rename-entry-html-to-index',
    enforce: 'post',
    generateBundle(_, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === 'asset' && item.fileName === targetHtmlName) {
          item.fileName = 'index.html';
        }
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const isLabBuild = mode === 'lab8' || mode === 'lab9';
  const entryHtml = `${mode}.html`;

  return {
    base: './',
    plugins: [
      react(),
      isLabBuild ? renameEntryHtmlPlugin(entryHtml) : null,
    ].filter(Boolean),
    build: isLabBuild
      ? {
          outDir: `../${mode}`,
          emptyOutDir: true,
          rollupOptions: {
            input: resolve(__dirname, entryHtml),
          },
        }
      : {
          outDir: 'dist',
          emptyOutDir: true,
          rollupOptions: {
            input: {
              main: resolve(__dirname, 'index.html'),
              lab8: resolve(__dirname, 'lab8.html'),
              lab9: resolve(__dirname, 'lab9.html'),
            },
          },
        },
  };
});
