import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth } from '#lib/server/auth.ts';
import { tooManyAttempts } from '#lib/server/rate-limit.ts';
import type { Actions, PageServerLoad } from './$types';

// Only send people back to a path on our own site, never to another domain.
function safeRedirect(target: string | null) {
	return target && target.startsWith('/') && !target.startsWith('//') ? target : '/dashboard';
}

export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.user) redirect(303, safeRedirect(url.searchParams.get('redirectTo')));
};

export const actions: Actions = {
	default: async ({ request, url, getClientAddress }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '');
		const password = String(form.get('password') ?? '');

		if (tooManyAttempts(`login:${getClientAddress()}:${email}`)) {
			return fail(429, { email, message: 'Too many attempts. Try again in a minute.' });
		}

		try {
			await auth.api.signInEmail({ body: { email, password } });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { email, message: 'Wrong email or password' });
			}
			return fail(500, { email, message: 'Unexpected error' });
		}
		redirect(303, safeRedirect(url.searchParams.get('redirectTo')));
	}
};
