<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		children: Snippet;
	};

	const { children }: Props = $props();
</script>

<a href="#main-content" class="skip-link">Skip to main content</a>
{@render children()}

<style>
	.skip-link {
		position: absolute;
		top: -100%;
		left: 0;
		z-index: 100;
		padding: 0.5rem 1rem;
		background: var(--color-surface, #fff);
		color: var(--color-text, #111);
		text-decoration: underline;
	}

	.skip-link:focus {
		top: 0;
	}
</style>
