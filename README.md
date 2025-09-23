# Codex CMS

A Laravel 12 + Inertia + Svelte 5 starter for building a modern content management system with Flowbite Svelte components. The front-end toolchain now mirrors the latest SvelteKit 2 experience, powered by Tailwind CSS 4 for styling. This iteration focuses on authentication pages and a polished onboarding experience.

## Getting Started

1. Install PHP dependencies (Laravel 12 targets PHP 8.2+):

   ```bash
   composer install
   cp .env.example .env
   php artisan key:generate
   ```

2. Configure your database connection inside `.env` and run the migrations:

   ```bash
   php artisan migrate
   ```

3. Install and compile the front-end assets (Node 20+ is recommended for the SvelteKit and Tailwind v4 toolchain):

   ```bash
   npm install
   npm run dev
   ```

4. Serve the application:

   ```bash
   php artisan serve
   ```

## Stack versions

- Laravel 12 with the latest application skeleton and PHP 8.2+ runtime expectations
- Inertia.js bridge with `@inertiajs/svelte@^2` to unlock Svelte 5 runes support
- Svelte 5 (aligned with the SvelteKit 2 compiler pipeline) for Flowbite Svelte-driven views and runes-ready components
- Tailwind CSS 4 (alpha channel) with updated plugin compatibility for Flowbite components

SvelteKit-style aliases are available (`@components`, `@layouts`, `@pages`) via the shared `svelte.config.js` and Vite configuration so the frontend structure mirrors the conventions of a standalone SvelteKit 2 project while still using Inertia for transport.

## Available Authentication Screens

- Login
- Registration
- Forgot password
- Reset password

All screens share a cohesive card layout and use Flowbite Svelte components for forms and buttons. Authenticated users are redirected to a simple dashboard placeholder that can be extended in future milestones.
