import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

// WRONG ON PURPOSE: the only check lives in the layout.
export const load: LayoutServerLoad = ({ locals }) => {
	if (!locals.user) redirect(303, '/login');
};
