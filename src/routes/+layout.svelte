<script lang="ts">
	import "./layout.css";
	import Sunlight from "$lib/components/Sunlight.svelte";
	import StickerBar from "$lib/components/StickerBar.svelte";
	import Frame from "$lib/components/Frame.svelte";

	const { children } = $props();

	const site = {
		title: "SillyHacks",
		description:
			"Bring your worst ideas to life at SillyHacks, a 12-hour hackathon where the silliest builders and visionaries in West Canada come together to have fun and create gloriously pointless things.",
		url: "https://sillyhacks.sfusurge.com",
		author: "https://sfusurge.com",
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
	<meta property="og:image:alt" content={site.title} />
	<meta property="og:image:width" content="1920" />
	<meta property="og:image:height" content="1417" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={site.title} />
	<meta name="twitter:description" content={site.description} />
</svelte:head>

<div class="app">
	<Sunlight />
	<StickerBar />

	<img src="/assets/DescriptionLeft.png" alt="Description left" class="desc left" />
	<img src="/assets/ContactInfo.png" alt="Contact Info" class="desc right" />

	<a class="logo" href="/">
		<img src="/assets/sillyhacks_logo.webp" alt="SillyHacks logo" />
		<div class="flex flex-row gap-2">
			<img src="/assets/surgelogo.svg" alt="SFU Surge logo" class="h-auto" />
			<div class="text-white text-sm font-normal font-geist text-nowrap">SFU Surge</div>
		</div>
	</a>

	<img
		src="/assets/stormyblush.webp"
		alt=""
		class="decor w-[210px] h-[262px] opacity-27 object-cover"
		style="top: 100px; left: 100px;"
	/>

	<img
		src="/assets/stormyweird.webp"
		alt=""
		class="decor w-[248px] h-[309px] opacity-50 object-cover"
		style="bottom: 200px; left: 300px;"
	/>

	<img
		src="/assets/stormymog.webp"
		alt=""
		class="decor w-[245px] h-[306px] opacity-13 object-cover"
		style="bottom: 100px; right: 125px;"
	/>
	<Frame />
	{@render children()}
</div>

<style>
	.app {
		position: relative;
		min-height: 100vh;

		padding-top: 10rem;

		background-image: url("/assets/bg noise.jpg");
		background-size: 50px 50px;

		overflow: hidden;
	}

	.logo {
		position: absolute;
		left: 50%;
		top: 0;
		transform: translate(-50%, 0);
		z-index: 1000;

		justify-content: flex-start;

		width: 100%;
		max-width: 1400px;
		height: fit-content;

		padding-top: 50px;
		padding-left: 50px;
	}

	.desc {
		position: absolute;
		bottom: 1.5rem;
		left: 1.5rem;

		opacity: 0.4;

		height: 65px;
		width: auto;


		@media (max-width: 800px) {
			height: 40px;
		}
	}


	.right {
		left: unset;
		right: 1.5rem;
	}

	.decor {
		position: absolute;
		mix-blend-mode: color-dodge;
		opacity: 0.15;
	}
</style>
