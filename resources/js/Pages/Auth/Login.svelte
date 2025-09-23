<script>
  import AuthLayout from '../../Layouts/AuthLayout.svelte';
  import { Button, Checkbox, Label, TextInput } from 'flowbite-svelte';
  import InputError from '../../Components/InputError.svelte';
  import AuthStatus from '../../Components/AuthStatus.svelte';
  import { Link, useForm, page } from '@inertiajs/svelte';

  const form = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const submit = () => {
    form.post('/login', {
      onFinish: () => form.reset('password'),
    });
  };

  $: status = $page.props?.flash?.status ?? '';
</script>

<AuthLayout
  title="Welcome back"
  subtitle="Access the editorial workspace, manage entries, and collaborate with your publishing team."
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

    <div class="space-y-2">
      <Label for="password" class="text-sm font-semibold text-slate-700">Password</Label>
      <TextInput
        id="password"
        name="password"
        type="password"
        placeholder="••••••••"
        bind:value={form.password}
        required
        autocomplete="current-password"
        color={form.errors.password ? 'failure' : 'gray'}
      />
      <InputError message={form.errors.password} />
    </div>

    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <Checkbox id="remember" bind:checked={form.remember} />
        <Label for="remember" class="text-sm text-slate-600">Remember me</Label>
      </div>
      <Link href="/forgot-password" class="text-sm font-semibold text-primary-600 hover:text-primary-500">
        Forgot password?
      </Link>
    </div>

    <Button type="submit" class="w-full" color="purple" size="lg" disabled={form.processing}>
      Sign in
    </Button>

    <p class="text-center text-sm text-slate-500">
      New to Codex CMS?
      <Link href="/register" class="font-semibold text-primary-600 hover:text-primary-500">Create an account</Link>
    </p>
  </form>
</AuthLayout>
