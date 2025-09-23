# Codex CMS

A Laravel 10 + Inertia + Svelte starter for building a modern content management system with Flowbite Svelte components. This initial iteration focuses on authentication pages and a polished onboarding experience.

## Getting Started

1. Install PHP dependencies:

   ```bash
   composer install
   cp .env.example .env
   php artisan key:generate
   ```

2. Configure your database connection inside `.env` and run the migrations:

   ```bash
   php artisan migrate
   ```

3. Install and compile the front-end assets:

   ```bash
   npm install
   npm run dev
   ```

4. Serve the application:

   ```bash
   php artisan serve
   ```

## Available Authentication Screens

- Login
- Registration
- Forgot password
- Reset password

All screens share a cohesive card layout and use Flowbite Svelte components for forms and buttons. Authenticated users are redirected to a simple dashboard placeholder that can be extended in future milestones.
