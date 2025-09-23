import './bootstrap';
import '../css/app.css';
import { mount } from 'svelte';
import { createInertiaApp } from '@inertiajs/svelte';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { InertiaProgress } from '@inertiajs/progress';

InertiaProgress.init({
    color: '#4f46e5',
    includeCSS: true,
});

createInertiaApp({
    resolve: (name) => resolvePageComponent(`./Pages/${name}.svelte`, import.meta.glob('./Pages/**/*.svelte')),
    setup({ el, App, props }) {
        mount(App, { target: el, props });
    },
});
