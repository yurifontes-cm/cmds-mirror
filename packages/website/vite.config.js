import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import * as path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
    // git path
    // https://git.campmon.com/CMDS/cmds/tree/master/packages/
    // base: '/pages/CMDS/prototypes/',
    plugins: [react()],
    resolve: {
        alias: {
        },
    },
    server: {
        host: '0.0.0.0',
    },
    build: {
        outDir: 'docs',
    },
});
