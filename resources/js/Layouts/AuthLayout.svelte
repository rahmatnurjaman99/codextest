<script>
  import Logo from '../Components/Logo.svelte';
  import { Card } from 'flowbite-svelte';

  export let title = '';
  export let subtitle = '';
</script>

<main class="relative min-h-screen overflow-hidden bg-slate-900">
  <div class="absolute inset-0 -z-10 bg-gradient-to-br from-primary-900 via-slate-900 to-slate-950"></div>
  <div class="absolute inset-x-0 top-0 -z-10 flex justify-center opacity-30">
    <div class="h-96 w-full max-w-5xl bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.3),rgba(15,23,42,0))]"></div>
  </div>

  <section class="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
      <div class="space-y-6 text-white">
        <Logo className="mb-8" />
        <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {#if subtitle}
          <p class="max-w-xl text-lg text-white/80">{subtitle}</p>
        {/if}
        <div class="hidden lg:block">
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/80 backdrop-blur">
              <h2 class="mb-2 text-base font-semibold text-white">Content-first</h2>
              <p>Organize and publish stories with an author-friendly editing experience.</p>
            </div>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/80 backdrop-blur">
              <h2 class="mb-2 text-base font-semibold text-white">Live previews</h2>
              <p>Preview page designs instantly with Svelte-powered components.</p>
            </div>
          </div>
        </div>
      </div>

      <Card class="card backdrop-blur-xl">
        <slot />
      </Card>
    </div>
  </section>
</main>
