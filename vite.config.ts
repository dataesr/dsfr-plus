import { resolve } from 'path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import libCss from 'vite-plugin-libcss';
import svgr from 'vite-plugin-svgr';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    svgr(),
    libCss(),
    dts({ insertTypesEntry: false }),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      formats: ['es'],
      cssFileName: 'style',
    },
    emptyOutDir: true,
    rollupOptions: {
      external: [
        /^@gouvfr\/dsfr/,
        'classnames',
        'react',
        'react-dom',
        'react/jsx-runtime',
      ],
      output: {
        exports: 'named',
        // preserveModules: true,
        preserveModulesRoot: 'src',
      },
    },
  },
})