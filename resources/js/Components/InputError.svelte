<script>
  export let message = '';
</script>

{#if message}
  <p class="mt-2 text-sm font-medium text-red-500">{message}</p>
{/if}
