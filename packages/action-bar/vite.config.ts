import {defineConfig} from 'vite';
import copy from 'rollup-plugin-copy'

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
        minify: true,
        lib: {
            entry,
            name: 'CmdsActionBar',
            formats: ['es', 'umd', 'cjs', 'iife'],
            fileName: (format) => (format === 'umd' ? 'index.js' : `cmds-action-bar.${format}.js`),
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
});