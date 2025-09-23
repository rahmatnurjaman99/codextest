<script>
  export let className = '';
</script>

<a href="/" class={`inline-flex items-center gap-3 text-white ${className}`}>
  <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 shadow-inner shadow-white/20">
    <span class="text-lg font-black tracking-widest text-white">CC</span>
  </span>
  <div class="flex flex-col text-left">
    <span class="text-xl font-semibold">Codex CMS</span>
    <span class="text-xs font-medium uppercase tracking-[0.3em] text-white/70">Inertia Svelte</span>
  </div>
</a>
