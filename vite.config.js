import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import path from 'path';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        svelte({
            compilerOptions: {
                hydratable: true,
                runes: true,
            },
            hot: !process.env.VITEST,
        }),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/js'),
            '@components': path.resolve(__dirname, 'resources/js/Components'),
            '@layouts': path.resolve(__dirname, 'resources/js/Layouts'),
            '@pages': path.resolve(__dirname, 'resources/js/Pages'),
        },
    },
    optimizeDeps: {
        include: ['flowbite-svelte'],
    },
});
