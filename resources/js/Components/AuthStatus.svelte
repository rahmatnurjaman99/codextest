<script>
  export let status = '';
</script>

{#if status}
  <div class="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 shadow-inner shadow-emerald-200/60">
    {status}
  </div>
{/if}
