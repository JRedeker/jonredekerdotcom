/**
 * Svelte action for scroll-triggered animations using IntersectionObserver.
 * Adds 'visible' class when element enters viewport.
 * Respects prefers-reduced-motion.
 */
export function inview(node: HTMLElement, options?: { delay?: number }) {
	const prefersReducedMotion =
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (prefersReducedMotion) {
		node.classList.add('visible');
		return { destroy() {} };
	}

	let timeoutId: ReturnType<typeof setTimeout> | undefined;

	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				const delay = options?.delay ?? 0;
				if (delay > 0) {
					timeoutId = setTimeout(() => {
						node.classList.add('visible');
					}, delay);
				} else {
					node.classList.add('visible');
				}
				observer.unobserve(node);
			}
		},
		{ threshold: 0.1 }
	);

	observer.observe(node);

	return {
		destroy() {
			if (timeoutId) clearTimeout(timeoutId);
			observer.disconnect();
		}
	};
}
