// See https://svelte.dev/docs/kit/types#app.d.ts for information about these interfaces

import type { auth } from "#lib/auth.server";

declare global {
	namespace App {
		interface Locals {
			user: typeof auth.$Infer.Session.user | null;
			session: typeof auth.$Infer.Session.session | null;

		}
	}
}

export {};
