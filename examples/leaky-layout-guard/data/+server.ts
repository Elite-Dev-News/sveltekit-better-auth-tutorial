import { json } from '@sveltejs/kit';

export const GET = () => json({ secret: 'the endpoint ran for a logged-out visitor' });
