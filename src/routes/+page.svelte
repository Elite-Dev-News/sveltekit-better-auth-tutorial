<script lang="ts">
	let { data } = $props();
</script>

<h1>Your private reading notes.</h1>
{#if data.user}
	<p>Welcome back, {data.user.name}. <a href="/dashboard">Go to your notes →</a></p>
{:else}
	<p><a href="/signup">Sign up</a> or <a href="/login">log in</a> to start writing.</p>
{/if}
