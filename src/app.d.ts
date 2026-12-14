import type { User, Session } from 'better-auth';

// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	namespace App {
		// null = "nobody is logged in". TypeScript makes every page handle that case.
		interface Locals {
			user: User | null;
			session: Session | null;
		}
	}
}

export {};
