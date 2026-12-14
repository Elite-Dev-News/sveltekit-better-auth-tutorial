<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<main>
	<header><a href="/" class="brand">📚 Shelf Notes</a></header>
	{@render children()}
</main>

<style>
	:global(body) {
		margin: 0;
		font-family: system-ui, sans-serif;
		background: #f6f4ef;
		color: #1f2328;
	}
	main { max-width: 640px; margin: 0 auto; padding: 24px; }
	header { margin-bottom: 20px; }
	.brand { font-weight: 700; font-size: 1.25rem; color: #1f2328; text-decoration: none; }
	:global(form) { display: flex; flex-direction: column; gap: 10px; }
	:global(input), :global(textarea) {
		font: inherit; padding: 10px 12px; border: 1px solid #c9c4b8; border-radius: 8px; background: #fff;
	}
	:global(button) {
		font: inherit; padding: 10px 14px; border: 0; border-radius: 8px;
		background: #ff3e00; color: #fff; font-weight: 600; cursor: pointer;
	}
	:global(button.ghost) { background: transparent; color: #57606a; border: 1px solid #c9c4b8; }
	:global(.error) { color: #b42318; background: #fde8e7; padding: 8px 12px; border-radius: 8px; margin: 0; }
</style>
