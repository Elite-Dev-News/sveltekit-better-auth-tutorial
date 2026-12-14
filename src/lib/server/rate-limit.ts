// Better Auth's built-in limiter only guards requests to /api/auth/*.
// Our form actions call auth.api directly, which skips it, so they get this small limiter.
// In-memory and per process: fine for one server. Use Redis or similar when you run several.
const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

export function tooManyAttempts(key: string, now = Date.now()): boolean {
	const entry = hits.get(key);
	if (!entry || entry.resetAt <= now) {
		hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
		return false;
	}
	entry.count += 1;
	return entry.count > MAX_ATTEMPTS;
}
