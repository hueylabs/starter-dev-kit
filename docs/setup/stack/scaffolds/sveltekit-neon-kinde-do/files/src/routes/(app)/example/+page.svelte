<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	const values = $derived(
		form && 'values' in form && form.values && typeof form.values === 'object'
			? (form.values as Record<string, string>)
			: ({} as Record<string, string>)
	);
	const fieldErrors = $derived(
		form && 'errors' in form && form.errors ? form.errors : undefined
	);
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
			aria-invalid={fieldErrors?.title ? 'true' : undefined}
			aria-describedby={fieldErrors?.title ? 'title-error' : undefined}
			value={values['title'] ?? ''}
		/>
		{#if fieldErrors?.title}
			<p id="title-error" role="alert">{fieldErrors.title.join(', ')}</p>
		{/if}

		<label for="description">Description (optional)</label>
		<textarea id="description" name="description" maxlength="2000"
			>{values['description'] ?? ''}</textarea
		>

		<button type="submit">Create</button>
	</form>

	{#if form && 'success' in form && form.success}
		<p role="status">Validated successfully (no persistence in scaffold).</p>
	{/if}
</main>
