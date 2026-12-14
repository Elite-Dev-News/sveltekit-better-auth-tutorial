import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth } from '#lib/server/auth.ts';
import { tooManyAttempts } from '#lib/server/rate-limit.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) redirect(303, '/dashboard');
};

export const actions: Actions = {
	default: async ({ request, getClientAddress }) => {
		const form = await request.formData();
		const name = String(form.get('name') ?? '');
		const email = String(form.get('email') ?? '');
		const password = String(form.get('password') ?? '');

		if (tooManyAttempts(`signup:${getClientAddress()}`)) {
			return fail(429, { name, email, message: 'Too many attempts. Try again in a minute.' });
		}

		try {
			// Runs on the server. The sveltekitCookies plugin puts the session cookie on our response.
			await auth.api.signUpEmail({ body: { name, email, password } });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { name, email, message: error.message || 'Sign up failed' });
			}
			return fail(500, { name, email, message: 'Unexpected error' });
		}
		// redirect() throws on purpose, so it lives outside the try/catch.
		redirect(303, '/dashboard');
	}
};
