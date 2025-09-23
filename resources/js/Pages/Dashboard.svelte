<script>
  import { Head, page } from '@inertiajs/svelte';
  import { Card, Button } from 'flowbite-svelte';

  const user = $derived($page.props?.auth?.user ?? {});
</script>

<Head title="Dashboard" />

<section class="min-h-screen bg-slate-50 py-16">
  <div class="mx-auto max-w-5xl px-6">
    <header class="mb-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="text-sm font-semibold uppercase tracking-widest text-primary-600">Overview</p>
        <h1 class="text-3xl font-semibold text-slate-900">Welcome back, {user?.name ?? 'creator'}!</h1>
        <p class="mt-2 max-w-2xl text-sm text-slate-600">This is the start of your Codex CMS workspace. From here you will be able to craft collections, publish entries, and orchestrate design systems.</p>
      </div>
      <Button color="purple" size="lg" type="button" class="shadow-lg shadow-primary-500/30">
        Create first collection
      </Button>
    </header>

    <div class="grid gap-6 md:grid-cols-2">
      <Card class="h-full rounded-2xl border border-slate-200 shadow-lg shadow-primary-900/5">
        <h2 class="text-lg font-semibold text-slate-900">What's next?</h2>
        <p class="mt-2 text-sm leading-6 text-slate-600">Start by outlining the content types your team needs. Collections help you structure entries like blog posts, landing pages, or documentation.</p>
        <ul class="mt-6 space-y-3 text-sm text-slate-700">
          <li class="flex items-start gap-3"><span class="mt-1 h-2.5 w-2.5 rounded-full bg-primary-500"></span>Generate your first collection schema.</li>
          <li class="flex items-start gap-3"><span class="mt-1 h-2.5 w-2.5 rounded-full bg-primary-500"></span>Invite collaborators to review and publish content.</li>
          <li class="flex items-start gap-3"><span class="mt-1 h-2.5 w-2.5 rounded-full bg-primary-500"></span>Use live preview links to validate final copy.</li>
        </ul>
      </Card>
      <Card class="h-full rounded-2xl border border-slate-200 shadow-lg shadow-primary-900/5">
        <h2 class="text-lg font-semibold text-slate-900">Looking for inspiration?</h2>
        <p class="mt-2 text-sm leading-6 text-slate-600">We've curated a library of starter templates to help you ship faster. Customize them with your brand and ship the first iteration today.</p>
        <Button color="light" class="mt-6 w-full justify-center" type="button">Browse templates</Button>
      </Card>
    </div>
  </div>
</section>
