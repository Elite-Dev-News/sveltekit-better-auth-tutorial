import type { Actions } from './$types';

export const actions: Actions = {
	default: async () => {
		return { secret: 'the action ran for a logged-out visitor' };
	}
};
