import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/kit/vite';

const config = {
    kit: {
        adapter: adapter(),
        alias: {
            $components: './resources/js/Components',
            $layouts: './resources/js/Layouts',
            $pages: './resources/js/Pages',
        },
    },
    compilerOptions: {
        runes: true,
        hydratable: true,
    },
    preprocess: [vitePreprocess({})],
};

export default config;
