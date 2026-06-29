import { headers } from "next/headers";
import { cache } from "react";

import { auth } from "@/lib/auth";

/**
 * Reads the current session on the server (Server Components, Route Handlers,
 * Server Actions). Wrapped in React.cache so multiple calls within a single
 * request hit the database at most once.
 *
 * This is the trust boundary for authentication. Middleware only does an
 * optimistic cookie-presence check; authorization decisions should be made
 * here and in the (upcoming) RBAC `can()` helper.
 */
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

export async function getCurrentUser() {
  const session = await getSession();
  return session?.user ?? null;
}
