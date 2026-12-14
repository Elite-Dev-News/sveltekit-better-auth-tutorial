<script lang="ts">
	import { enhance } from '$app/forms';
	let { data, form } = $props();
</script>

<div class="top">
	<h1>{data.user.name}'s notes</h1>
	<form method="post" action="?/signOut" use:enhance>
		<button class="ghost">Sign out</button>
	</form>
</div>

<form method="post" action="?/add" use:enhance>
	<textarea name="body" rows="2" placeholder="What did you read today?"></textarea>
	{#if form?.message}<p class="error">{form.message}</p>{/if}
	<button>Add note</button>
</form>

<ul id="notes">
	{#each data.notes as n (n.id)}
		<li>
			<span>{n.body}</span>
			<form method="post" action="?/delete" use:enhance>
				<input type="hidden" name="id" value={n.id} />
				<button class="ghost" aria-label="Delete note">✕</button>
			</form>
		</li>
	{:else}
		<li class="empty">No notes yet.</li>
	{/each}
</ul>

<style>
	.top { display: flex; justify-content: space-between; align-items: center; }
	ul { list-style: none; padding: 0; margin-top: 20px; display: flex; flex-direction: column; gap: 8px; }
	li { display: flex; justify-content: space-between; align-items: center; gap: 12px;
		background: #fff; border: 1px solid #e3ded2; border-radius: 10px; padding: 10px 14px; }
	li form { flex-direction: row; }
	.empty { color: #57606a; }
</style>
