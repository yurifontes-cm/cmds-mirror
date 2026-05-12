import {defineConfig, createLogger} from 'vite';
import react from '@vitejs/plugin-react';

const logger = createLogger();
const originalWarn = logger.warn;
logger.warn = (msg, options) => {
    if (typeof msg === 'string' && msg.includes('@charset must precede')) return;
    originalWarn(msg, options);
};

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
    customLogger: logger,
    define: {
        IS_PUBLIC: JSON.stringify(true),
        GIT_PATH: JSON.stringify('/'),
    },
    plugins: [react()],
    resolve: {
        alias: {
            'react-hotkeys': 'react-hotkeys/es/index.js',
        },
    },
    server: {
        host: '0.0.0.0',
    },
    css: {
        lightningcss: {
            errorRecovery: true,
        },
        preprocessorOptions: {
            scss: {
                silenceDeprecations: ['import', 'global-builtin', 'legacy-js-api'],
            },
        },
    },
    build: {
        outDir: 'distpublic',
        cssCodeSplit: false,
        rollupOptions: {
            output: {
                entryFileNames: 'main.js',
                chunkFileNames: '[name].js',
                assetFileNames: (asset) => {
                    if (asset.name && asset.name.endsWith('.css')) {
                        return 'cmds-website.css';
                    }
                    if (asset.name && fontFileNames.includes(asset.name)) {
                        return 'assets/[name].[ext]';
                    }
                    return 'assets/[name]-[hash].[ext]';
                },
            },
        },
    },
});
