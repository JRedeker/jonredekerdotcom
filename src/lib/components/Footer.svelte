<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer>
	<div class="footer-content">
		<p class="made-with">Built with curiosity, coffee, and SvelteKit.</p>
		<div class="footer-links">
			<a href="https://github.com/JRedeker" target="_blank" rel="noopener noreferrer"> GitHub </a>
			<span class="dot" aria-hidden="true">·</span>
			<a href="https://www.linkedin.com/in/jredeker/" target="_blank" rel="noopener noreferrer">
				LinkedIn
			</a>
			<span class="dot" aria-hidden="true">·</span>
			<a href="https://sharperflow.com" target="_blank" rel="noopener noreferrer"> SharperFlow </a>
			<span class="dot" aria-hidden="true">·</span>
			<a href="mailto:jon@sharperflow.com"> Email </a>
		</div>
		<p class="copyright">&copy; {currentYear} Jon Redeker</p>
	</div>
</footer>

<style>
	footer {
		padding: var(--space-16) var(--space-6);
		border-top: 1px solid var(--color-border);
		margin-top: var(--space-32);
	}

	.footer-content {
		max-width: var(--max-width);
		margin: 0 auto;
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.made-with {
		font-size: var(--font-size-sm);
		color: var(--color-text-subtle);
		font-style: italic;
	}

	.footer-links {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-3);
		flex-wrap: wrap;
	}

	.footer-links a {
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
		transition: color var(--transition-fast);
	}

	.footer-links a:hover {
		color: var(--color-accent);
	}

	.dot {
		color: var(--color-text-subtle);
		font-size: var(--font-size-xs);
	}

	.copyright {
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
	}
</style>
