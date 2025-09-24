<script>
  import AuthLayout from '@layouts/AuthLayout.svelte';
  import { Button, Label, TextInput } from 'flowbite-svelte';
  import InputError from '@components/InputError.svelte';
  import { Link, page, useForm } from '@inertiajs/svelte';

  export let email = '';
  export let token = '';

  const form = useForm({
    token,
    email,
    password: '',
    password_confirmation: '',
  });

  const submit = () => {
    form.post('/reset-password', {
      onFinish: () => form.reset('password', 'password_confirmation'),
    });
  };

  const status = $derived($page.props?.flash?.status ?? '');
</script>

<AuthLayout
  title="Choose a fresh password"
  subtitle="Strong passwords keep your content safe. Use at least 8 characters including a mix of numbers and symbols."
>
  <form class="space-y-6" on:submit|preventDefault={submit}>
    {#if status}
      <div class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 shadow-inner shadow-emerald-200/60">
        {status}
      </div>
    {/if}

    <div class="space-y-2">
      <Label for="email" class="text-sm font-semibold text-slate-700">Email address</Label>
      <TextInput
        id="email"
        name="email"
        type="email"
        bind:value={form.email}
        autocomplete="email"
        required
        color={form.errors.email ? 'failure' : 'gray'}
      />
      <InputError message={form.errors.email} />
    </div>

    <div class="space-y-2">
      <Label for="password" class="text-sm font-semibold text-slate-700">New password</Label>
      <TextInput
        id="password"
        name="password"
        type="password"
        placeholder="Create a new password"
        bind:value={form.password}
        autocomplete="new-password"
        required
        color={form.errors.password ? 'failure' : 'gray'}
      />
      <InputError message={form.errors.password} />
    </div>

    <div class="space-y-2">
      <Label for="password_confirmation" class="text-sm font-semibold text-slate-700">Confirm password</Label>
      <TextInput
        id="password_confirmation"
        name="password_confirmation"
        type="password"
        placeholder="Repeat your password"
        bind:value={form.password_confirmation}
        autocomplete="new-password"
        required
        color={form.errors.password_confirmation ? 'failure' : 'gray'}
      />
      <InputError message={form.errors.password_confirmation} />
    </div>

    <Button type="submit" class="w-full" color="purple" size="lg" disabled={form.processing}>
      Update password
    </Button>

    <p class="text-center text-sm text-slate-500">
      Remembered your password?
      <Link href="/login" class="font-semibold text-primary-600 hover:text-primary-500">Return to sign in</Link>
    </p>
  </form>
</AuthLayout>
