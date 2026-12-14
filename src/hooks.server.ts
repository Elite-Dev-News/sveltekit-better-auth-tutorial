import type { Handle } from '@sveltejs/kit/hooks';
import { redirect } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { auth } from '#lib/server/auth.ts';
import { svelteKitHandler } from 'better-auth/svelte-kit';

// 1. Who is asking? Fill locals, and let Better Auth answer /api/auth/* itself.
const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });
	event.locals.user = session?.user ?? null;
	event.locals.session = session?.session ?? null;

	return svelteKitHandler({ event, resolve, auth, building });
};

// 2. The gate: everything inside the (app) group needs a logged-in user.
// The hook runs for pages, form actions and +server endpoints alike.
const handleGuard: Handle = async ({ event, resolve }) => {
	if (event.route.id?.startsWith('/(app)') && !event.locals.user) {
		// Form posts and JSON endpoints get a plain 401. Page visits get sent to the login page.
		if (event.request.method !== 'GET' || event.route.id.startsWith('/(app)/api')) {
			return new Response('Unauthorized', { status: 401 });
		}
		redirect(303, `/login?redirectTo=${encodeURIComponent(event.url.pathname)}`);
	}
	return resolve(event);
};

export const handle = sequence(handleBetterAuth, handleGuard);
