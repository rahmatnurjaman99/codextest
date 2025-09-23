import forms from '@tailwindcss/forms';
import flowbitePlugin from 'flowbite/plugin';
import defaultTheme from 'tailwindcss/defaultTheme';

const contentGlobs = [
    './resources/views/**/*.blade.php',
    './resources/js/**/*.{svelte,js,ts}',
    './storage/framework/views/*.php',
    './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
    './node_modules/flowbite-svelte/**/*.{html,js,svelte,ts}',
    './node_modules/flowbite/**/*.{js,ts}',
];

export default {
    darkMode: 'class',
    future: {
        hoverOnlyWhenSupported: true,
    },
    content: {
        files: contentGlobs,
    },
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                primary: {
                    50: '#eef2ff',
                    100: '#e0e7ff',
                    200: '#c7d2fe',
                    300: '#a5b4fc',
                    400: '#818cf8',
                    500: '#6366f1',
                    600: '#4f46e5',
                    700: '#4338ca',
                    800: '#3730a3',
                    900: '#312e81'
                }
            }
        }
    },
    safelist: ['dark'],
    plugins: [forms, flowbitePlugin],
};
