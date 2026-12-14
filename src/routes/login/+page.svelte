<script lang="ts">
	import { enhance } from '$app/forms';
	let { form } = $props();
</script>

<h1>Log in</h1>
<form method="post" use:enhance>
	<input name="email" type="email" placeholder="Email" value={form?.email ?? ''} required />
	<input name="password" type="password" placeholder="Password" required />
	{#if form?.message}<p class="error">{form.message}</p>{/if}
	<button>Log in</button>
</form>
<p>New here? <a href="/signup">Create an account</a></p>
