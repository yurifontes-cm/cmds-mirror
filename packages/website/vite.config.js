import {defineConfig, createLogger} from 'vite';
import react from '@vitejs/plugin-react';

// Suppress mid-file @charset warnings emitted by postcss-import 16. The
// published @cmds/*/dist/component.css files bake @charset in mid-file
// (artifact of how each component package was originally built); browsers
// ignore them. Real fix is rebuilding every component package upstream.
const logger = createLogger();
const originalWarn = logger.warn;
logger.warn = (msg, options) => {
    if (typeof msg === 'string' && msg.includes('@charset must precede')) return;
    originalWarn(msg, options);
};

// Fonts that need stable (un-hashed) filenames because they're referenced
// externally (e.g., the cmds-website.css consumers, CDN entries).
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
        IS_PUBLIC: JSON.stringify(false),
        GIT_PATH: JSON.stringify('https://git.campmon.com/CMDS/cmds/tree/master/packages/'),
    },
    plugins: [react()],
    resolve: {
        alias: {
            // react-hotkeys "module" field points at index.es.js which is
            // actually CJS (`module.exports = require(...)`). esbuild pre-bundles
            // it but the generated bindings reference undefined names like
            // GlobalHotKeys_default. Alias directly to the real ESM entry.
            'react-hotkeys': 'react-hotkeys/es/index.js',
        },
        // The monorepo root has react@18 hoisted (transitive from older
        // @cmds/* deps); the website wants react@19. Without dedupe, packages
        // served from /@fs/.../packages/* resolve react upward to the root
        // copy while the website resolves its local copy, loading two Reacts
        // and triggering "React Element from an older version" errors.
        dedupe: ['react', 'react-dom'],
    },
    server: {
        host: '0.0.0.0',
    },
    css: {
        // Strip legacy IE hacks (*zoom etc.) in some older CMDS source CSS files
        // instead of failing the lightningcss minify step.
        lightningcss: {
            errorRecovery: true,
        },
        preprocessorOptions: {
            scss: {
                // Sass 1.80+ deprecates @import (removal in 3.0). Migrating to
                // @use/@forward across every .scss file is a separate project;
                // silence until then.
                silenceDeprecations: ['import', 'global-builtin', 'legacy-js-api'],
            },
        },
    },
    build: {
        outDir: 'dist',
        // Single CSS bundle so makepublic.js can pick up `cmds-website.css`.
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
