<script lang="ts">
	import '../app.css';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();

	const title = 'Jon Redeker — Builder, Creator, Dad';
	const description =
		'Software Product Owner, open source creator, and founder of SharperFlow. Building developer tools, collecting Pokemon cards, and raising tiny humans in Grand Rapids, MI.';
	const url = 'https://jonredeker.com';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="theme-color" content="#0c0a09" />

	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:url" content={url} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />

	<meta name="referrer" content="strict-origin-when-cross-origin" />
</svelte:head>

<Nav />

<main id="main">
	{@render children()}
</main>

<Footer />
