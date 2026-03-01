<script lang="ts">
	import './layout.css';
    import Sunlight from '$lib/components/Sunlight.svelte';

	const { children } = $props();
</script>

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