<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head>
	<title>Example — golden path</title>
</svelte:head>

<main id="main-content">
	<h1>Example route</h1>
	<p>Signed in as {data.user.email ?? data.user.id}.</p>

	<form method="POST" action="?/create" use:enhance>
		<label for="title">Title</label>
		<input
			id="title"
			name="title"
			type="text"
			required
			maxlength="200"
			aria-invalid={form?.errors?.title ? 'true' : undefined}
			aria-describedby={form?.errors?.title ? 'title-error' : undefined}
			value={form?.values?.title ?? ''}
		/>
		{#if form?.errors?.title}
			<p id="title-error" role="alert">{form.errors.title.join(', ')}</p>
		{/if}

		<label for="description">Description (optional)</label>
		<textarea id="description" name="description" maxlength="2000"
			>{form?.values?.description ?? ''}</textarea
		>

		<button type="submit">Create</button>
	</form>

	{#if form?.error}
		<p role="alert">{form.error}</p>
	{/if}
	{#if form?.success}
		<p role="status">Validated successfully (no persistence in scaffold).</p>
	{/if}
</main>
