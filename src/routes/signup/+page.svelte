<script lang="ts">
	import { enhance } from '$app/forms';
	let { form } = $props();
</script>

<h1>Create your account</h1>
<form method="post" use:enhance>
	<input name="name" placeholder="Name" value={form?.name ?? ''} required />
	<input name="email" type="email" placeholder="Email" value={form?.email ?? ''} required />
	<input name="password" type="password" placeholder="Password (8+ characters)" required />
	{#if form?.message}<p class="error">{form.message}</p>{/if}
	<button>Sign up</button>
</form>
<p>Already have an account? <a href="/login">Log in</a></p>
