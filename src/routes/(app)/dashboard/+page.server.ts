import { fail, redirect } from '@sveltejs/kit';
import { and, desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { note } from '#lib/server/db/schema.ts';
import { auth } from '#lib/server/auth.ts';
import { requireLogin } from '#lib/server/guard.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const { user } = requireLogin();
	const notes = await db
		.select({ id: note.id, body: note.body })
		.from(note)
		.where(eq(note.userId, user.id))
		.orderBy(desc(note.createdAt));
	return { user: { name: user.name, email: user.email }, notes };
};

export const actions: Actions = {
	add: async ({ request }) => {
		const { user } = requireLogin();
		const body = String((await request.formData()).get('body') ?? '').trim();
		if (!body) return fail(400, { message: 'Write something first' });
		await db.insert(note).values({ userId: user.id, body });
	},
	delete: async ({ request }) => {
		const { user } = requireLogin();
		const id = String((await request.formData()).get('id') ?? '');
		// Match the note id AND the owner, so nobody can delete someone else's note by guessing an id.
		await db.delete(note).where(and(eq(note.id, id), eq(note.userId, user.id)));
	},
	signOut: async ({ request }) => {
		await auth.api.signOut({ headers: request.headers });
		redirect(303, '/');
	}
};
