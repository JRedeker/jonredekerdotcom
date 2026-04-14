<script lang="ts">
	let scrolled = $state(false);

	function handleScroll() {
		scrolled = window.scrollY > 20;
	}
</script>

<svelte:window onscroll={handleScroll} />

<a href="#main" class="skip-link">Skip to content</a>

<nav class:scrolled>
	<a href="/" class="nav-name">Jon Redeker</a>

	<ul>
		<li><a href="#about">About</a></li>
		<li><a href="#work">Work</a></li>
		<li><a href="#projects">Projects</a></li>
		<li><a href="#contact">Contact</a></li>
	</ul>
</nav>

<style>
	.skip-link {
		position: absolute;
		top: -100%;
		left: var(--space-4);
		z-index: 100;
		padding: var(--space-2) var(--space-4);
		background: var(--color-accent);
		color: var(--color-bg);
		font-size: var(--font-size-sm);
		border-radius: var(--border-radius);
		transition: top var(--transition-fast);
	}

	.skip-link:focus {
		top: var(--space-4);
	}

	nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 50;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-4) var(--space-6);
		background: transparent;
		transition:
			background var(--transition-base),
			border-color var(--transition-base),
			backdrop-filter var(--transition-base);
		border-bottom: 1px solid transparent;
	}

	nav.scrolled {
		background: rgba(12, 10, 9, 0.85);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom-color: var(--color-border);
	}

	.nav-name {
		font-family: var(--font-heading);
		font-size: var(--font-size-lg);
		font-weight: 600;
		color: var(--color-text);
		min-height: 44px;
		display: flex;
		align-items: center;
	}

	.nav-name:hover {
		color: var(--color-accent);
	}

	ul {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		list-style: none;
	}

	ul a {
		display: inline-flex;
		align-items: center;
		padding: var(--space-2) var(--space-3);
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		border-radius: var(--border-radius);
		transition:
			color var(--transition-fast),
			background var(--transition-fast);
	}

	ul a:hover {
		color: var(--color-text);
		background: var(--color-bg-elevated);
	}

	@media (max-width: 640px) {
		nav {
			padding: var(--space-3) var(--space-4);
		}

		ul {
			gap: 0;
		}

		ul a {
			padding: var(--space-2);
			font-size: var(--font-size-xs);
		}
	}
</style>
