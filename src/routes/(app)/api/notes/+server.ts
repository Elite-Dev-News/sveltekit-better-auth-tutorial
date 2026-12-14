import { json } from '@sveltejs/kit';
import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { note } from '#lib/server/db/schema.ts';
import { requireLogin } from '#lib/server/guard.ts';
import type { RequestHandler } from './$types';

// A JSON endpoint. Endpoints never run layout loads, so they need their own check.
export const GET: RequestHandler = async () => {
	const { user } = requireLogin();
	const notes = await db
		.select({ id: note.id, body: note.body })
		.from(note)
		.where(eq(note.userId, user.id))
		.orderBy(desc(note.createdAt));
	return json(notes);
};
