import {defineConfig} from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
    server: {
        host: '0.0.0.0',
        port: 5001,
    },
    root: 'preview/',
    build: {
        lib: {
            entry: '/preview/index.tsx',
            name: 'SolarPreviewApp',
            formats: ['es', 'umd', 'cjs', 'iife'],
        },
        rollupOptions: {
            external: ['react', 'react-dom', /^lit/, 'react-router', 'react-router-dom'],
            output: {
                globals: {
                    'react': 'React',
                },
            },
        },
    },
});
