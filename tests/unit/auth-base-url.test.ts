import { betterAuth } from "better-auth";
import { magicLink } from "better-auth/plugins";
import { describe, expect, it } from "vitest";
import { authBaseURL } from "@/lib/auth/base-url";

const ORIGINAL = "https://huddle.example.app";
const OWN_DOMAIN = "https://huddle.example.com";

function setup() {
  const links: string[] = [];
  const auth = betterAuth({
    secret: "a-test-secret-that-is-long-enough-1234",
    baseURL: authBaseURL({ BETTER_AUTH_URL: ORIGINAL, APP_URL: OWN_DOMAIN }),
    socialProviders: { google: { clientId: "g", clientSecret: "gs" } },
    plugins: [magicLink({ sendMagicLink: async ({ url }) => void links.push(url) })],
  });
  const post = (origin: string, path: string, body: object) =>
    auth.handler(
      new Request(`${origin}/api/auth${path}`, {
        method: "POST",
        headers: { origin, host: new URL(origin).host, "content-type": "application/json", cookie: "seen=1" },
        body: JSON.stringify(body),
      }),
    );
  return { links, post };
}

describe("authBaseURL", () => {
  it("lists one host when both addresses are the same", () => {
    expect(authBaseURL({ BETTER_AUTH_URL: "http://localhost:3000", APP_URL: "http://localhost:3000" })).toEqual({
      allowedHosts: ["localhost:3000"],
      fallback: "http://localhost:3000",
    });
  });

  it.each([ORIGINAL, OWN_DOMAIN])("keeps sign-in on %s when it starts there", async (origin) => {
    const { links, post } = setup();
    await post(origin, "/sign-in/magic-link", { email: "ada@example.com", callbackURL: "/dashboard" });
    expect(new URL(links[0]).origin).toBe(origin);

    const res = await post(origin, "/sign-in/social", { provider: "google", callbackURL: "/dashboard" });
    const { url } = (await res.json()) as { url: string };
    expect(new URL(url).searchParams.get("redirect_uri")).toBe(`${origin}/api/auth/callback/google`);
  });

  it("never sends a link to an address Huddle doesn't own", async () => {
    const { links, post } = setup();
    await post("https://elsewhere.example", "/sign-in/magic-link", { email: "ada@example.com", callbackURL: "/" });
    expect(new URL(links[0]).origin).toBe(ORIGINAL);
  });
});
