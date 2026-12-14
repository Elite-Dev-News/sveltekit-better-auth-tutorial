import { redirect } from '@sveltejs/kit';
import { getRequestEvent } from '$app/server';

// A second lock on every door: call this at the top of each load, action or endpoint
// that needs a user. It works even if someone moves the route out of the (app) group.
export function requireLogin() {
	const { locals, url } = getRequestEvent();
	if (!locals.user || !locals.session) {
		redirect(303, `/login?redirectTo=${encodeURIComponent(url.pathname)}`);
	}
	return { user: locals.user, session: locals.session };
}
