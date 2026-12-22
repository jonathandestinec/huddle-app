import type { Env } from "@/lib/env";

/**
 * Huddle can be live on more than one address (its own domain plus the original one).
 * Sign-in has to start and finish on the address the visitor is using, because the session
 * cookie belongs to that address. Emailed links and the Google return address follow it too.
 * Any other host falls back to BETTER_AUTH_URL.
 */
export function authBaseURL(env: Pick<Env, "BETTER_AUTH_URL" | "APP_URL">) {
  const hosts = [env.BETTER_AUTH_URL, env.APP_URL].map((u) => new URL(u).host);
  return { allowedHosts: [...new Set(hosts)], fallback: env.BETTER_AUTH_URL };
}
