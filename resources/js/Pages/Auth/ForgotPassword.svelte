<script>
  import AuthLayout from '../../Layouts/AuthLayout.svelte';
  import { Button, Label, TextInput } from 'flowbite-svelte';
  import InputError from '../../Components/InputError.svelte';
  import AuthStatus from '../../Components/AuthStatus.svelte';
  import { Link, page, useForm } from '@inertiajs/svelte';

  const form = useForm({
    email: '',
  });

  const submit = () => {
    form.post('/forgot-password');
  };

  $: status = $page.props?.flash?.status ?? '';
</script>

<AuthLayout
  title="Reset your access"
  subtitle="Enter the email associated with your account and we'll send a secure link to reset your password."
>
  <form class="space-y-6" on:submit|preventDefault={submit}>
    <AuthStatus {status} />

    <div class="space-y-2">
      <Label for="email" class="text-sm font-semibold text-slate-700">Email address</Label>
      <TextInput
        id="email"
        name="email"
        type="email"
        placeholder="you@example.com"
        bind:value={form.email}
        required
        autocomplete="email"
        color={form.errors.email ? 'failure' : 'gray'}
      />
      <InputError message={form.errors.email} />
    </div>

    <Button type="submit" class="w-full" color="purple" size="lg" disabled={form.processing}>
      Email reset link
    </Button>

    <p class="text-center text-sm text-slate-500">
      Changed your mind?
      <Link href="/login" class="font-semibold text-primary-600 hover:text-primary-500">Back to sign in</Link>
    </p>
  </form>
</AuthLayout>
