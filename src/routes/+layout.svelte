<script lang="ts">
	import './layout.css';
    import Sunlight from '$lib/components/Sunlight.svelte';

	const { children } = $props();

	const site = {
		title: 'SillyHacks',
		description: 'Bring your worst ideas to life at SillyHacks, a 12-hour hackathon where the silliest builders and visionaries in West Canada come together to have fun and create gloriously pointless things.',
		url: 'https://sillyhacks.sfusurge.com',
		author: 'https://sfusurge.com'
	};
</script>

<svelte:head>
	<title>{site.title} | SFU Surge</title>
	<meta name="description" content={site.description} />
	<meta name="theme-color" content="#000" />

	<meta property="article:author" content={site.author} />
	<meta property="article:publisher" content={site.author} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={site.title} />
	<meta property="og:description" content={site.description} />
	{#if site.url}
		<meta property="og:url" content={site.url} />
	{/if}
	<meta property="og:image" content="/assets/sillyhacksheader.webp" />
	<meta property="og:image:type" content="image/webp" />
	<meta property="og:image:alt" content={site.title}/>
	<meta property="og:image:width" content="1920" />
	<meta property="og:image:height" content="1417" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={site.title} />
	<meta name="twitter:description" content={site.description} />
</svelte:head>

<div class="app">
  <Sunlight />
  {@render children()}
</div>

<style>
  .app {
    position: relative;
    min-height: 100vh;
  }
</style>