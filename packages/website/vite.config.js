import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import * as path from 'path';

const fontFileNames = [
    'Graphik-Black.ttf',
    'Graphik-BlackItalic.ttf',
    'Graphik-Bold.ttf',
    'Graphik-BoldItalic.ttf',
    'Graphik-Extralight.ttf',
    'Graphik-ExtralightItalic.ttf',
    'Graphik-Regular.otf',
    'Graphik-Italic.ttf',
    'Graphik-Light.ttf',
    'Graphik-LightItalic.ttf',
    'Graphik-Medium.ttf',
    'Graphik-MediumItalic.ttf',
    'Graphik-Regular.ttf',
    'Graphik-Semibold.ttf',
    'Graphik-SemiboldItalic.ttf',
    'Graphik-Thin.ttf',
    'Graphik-ThinItalic.ttf',
    'Hack-Regular.ttf',
];

// https://vitejs.dev/config/
export default defineConfig({
    // base: '/pages/CMDS/prototypes/',
    define: {
        IS_PUBLIC: JSON.stringify(false),
        GIT_PATH: JSON.stringify('https://git.campmon.com/CMDS/cmds/tree/master/packages/'),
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
        // Strip legacy IE hacks (*zoom etc.) instead of failing the build —
        // present in some older CMDS CSS source files.
        lightningcss: {
            errorRecovery: true,
        },
    },
    build: {
        outDir: 'dist',
        rollupOptions: {
            output: {
             assetFileNames (file) {
              return fontFileNames.includes(file.name)
                ? `assets/[name].[ext]`
                : `assets/[name]-[hash].[ext]`;
              },
            },
        },
    },
});
