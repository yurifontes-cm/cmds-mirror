import {defineConfig} from 'vite';
const copy = require('rollup-plugin-copy');
const {terser} = require('rollup-plugin-terser');

import {entry} from './package.json';
// https://vitejs.dev/config/
export default defineConfig({
    // test: {
    //     globals: true,
    //     environment: 'jsdom',
    //     setupFiles: '../../test/test-config.ts',
    // },
    server: {
        host: '0.0.0.0',
    },
    // strip comments from the output
    esbuild: {legalComments: 'none'},
    build: {
        emptyOutDir: false,
        minify: true,
        lib: {
            entry,
            name: 'CmdsSkeletonLoader',
            formats: ['es', 'umd', 'cjs', 'iife'],
            fileName: (format) => (format === 'umd' ? 'index.js' : `cmds-skeleton-loader.${format}.js`),
        },
        rollupOptions: {
            external: ['react', 'react-dom', /^lit/],
            // @ts-ignore
            output: {
                globals: {
                    'react': 'React',
                },
                // override the 'style' output in this version of vite
                assetFileNames (file) {
                    return file.name === 'style.css' ? 'component.css' : file.name;
                },
            },
        },
    },
    plugins: [
        // this version of vite seems to not touch es files, so bring rollup's terser plugin in to do the job
        terser(),
        // we also previously sent these files across for documentation
        copy({
            targets: [
              {src: 'src/variables.js', dest: 'dist'},
              {src: 'src/theming.js', dest: 'dist'},
              {src: 'src/ComponentVariables.scss', dest: 'dist'},
              {src: 'src/DocumentedVariables.scss', dest: 'dist'},
            ],
          }),
    ],
});