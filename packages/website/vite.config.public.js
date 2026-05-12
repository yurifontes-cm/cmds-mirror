import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import * as path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
    // base: '/pages/CMDS/prototypes/',
    define: {
        IS_PUBLIC: JSON.stringify(false),
        GIT_PATH: JSON.stringify('/'),
    },
    plugins: [react()],
    resolve: {
        alias: {
        },
    },
    server: {
        host: '0.0.0.0',
    },
    css: {
        lightningcss: {
            errorRecovery: true,
        },
    },
    build: {
        outDir: 'distpublic',
    },
});
