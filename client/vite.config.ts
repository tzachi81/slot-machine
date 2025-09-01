import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { hostname } from 'os';

export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            input: 'index.html',
        },
        outDir: 'dist',
        emptyOutDir: true,
    },
    server: {
        host: '127.0.0.1',
        port: 5500,
    },    
});