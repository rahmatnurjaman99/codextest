<script>
  import AuthLayout from '../../Layouts/AuthLayout.svelte';
  import { Button, Label, TextInput } from 'flowbite-svelte';
  import InputError from '../../Components/InputError.svelte';
  import { Link, useForm } from '@inertiajs/svelte';

  const form = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const submit = () => {
    form.post('/register', {
      onFinish: () => form.reset('password', 'password_confirmation'),
    });
  };
</script>

<AuthLayout
  title="Create your editor profile"
  subtitle="Spin up spaces for marketing sites, blogs, documentation, and more — everything you need to publish with confidence."
>
  <form class="space-y-6" on:submit|preventDefault={submit}>
    <div class="space-y-2">
      <Label for="name" class="text-sm font-semibold text-slate-700">Full name</Label>
      <TextInput
        id="name"
        name="name"
        type="text"
        placeholder="Leslie Alexander"
        bind:value={form.name}
        required
        autocomplete="name"
        color={form.errors.name ? 'failure' : 'gray'}
      />
      <InputError message={form.errors.name} />
    </div>

    <div class="space-y-2">
      <Label for="email" class="text-sm font-semibold text-slate-700">Work email</Label>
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
        placeholder="Create a secure password"
        bind:value={form.password}
        required
        autocomplete="new-password"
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
        required
        autocomplete="new-password"
        color={form.errors.password_confirmation ? 'failure' : 'gray'}
      />
      <InputError message={form.errors.password_confirmation} />
    </div>

    <Button type="submit" class="w-full" color="purple" size="lg" disabled={form.processing}>
      Sign up
    </Button>

    <p class="text-center text-sm text-slate-500">
      Already have an account?
      <Link href="/login" class="font-semibold text-primary-600 hover:text-primary-500">Sign in</Link>
    </p>
  </form>
</AuthLayout>
