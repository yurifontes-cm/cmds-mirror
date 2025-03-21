import {defineConfig} from 'vite';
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
    build: {
        lib: {
            entry,
            name: 'CmdsActionBar',
            formats: ['es', 'umd', 'cjs', 'iife'],
            fileName: (format) => (format === 'umd' ? 'index.js' : `cmds-action-bar.${format}.js`),
        },
        rollupOptions: {
            external: ['react', 'react-dom', /^lit/],
            output: {
                globals: {
                    'react': 'React',
                },
            },
        },
    },
});