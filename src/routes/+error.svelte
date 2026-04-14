<script lang="ts">
	import { page } from '$app/stores';
</script>

<div class="error-page">
	<h1>{$page.status}</h1>
	<p class="message">{$page.error?.message ?? 'Page not found'}</p>
	<p class="hint">Looks like this page wandered off. Let's get you back.</p>
	<a href="/" class="home-link">
		Go home
		<span aria-hidden="true">→</span>
	</a>
</div>

<style>
	.error-page {
		min-height: 60vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: var(--space-16) var(--space-6);
	}

	h1 {
		font-size: var(--font-size-hero);
		color: var(--color-text-subtle);
		margin-bottom: var(--space-2);
	}

	.message {
		font-size: var(--font-size-xl);
		color: var(--color-text-muted);
		margin-bottom: var(--space-2);
	}

	.hint {
		font-size: var(--font-size-base);
		color: var(--color-text-subtle);
		margin-bottom: var(--space-8);
	}

	.home-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-6);
		font-size: var(--font-size-sm);
		font-weight: 600;
		color: var(--color-text);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-xl);
		transition:
			border-color var(--transition-fast),
			background var(--transition-fast),
			gap var(--transition-fast);
	}

	.home-link:hover {
		border-color: var(--color-accent);
		background: var(--color-accent-subtle);
		gap: var(--space-3);
	}
</style>
