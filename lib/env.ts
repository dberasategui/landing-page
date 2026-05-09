/** Typed accessors for environment variables. Keeps startup permissive so `next build` succeeds without production secrets. */

export function getPublicSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && /^https?:\/\//.test(raw)) {
    return raw.replace(/\/$/, "");
  }
  return "http://localhost:3000";
}

export function getTurnstileSiteKey(): string | undefined {
  const v = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  return v || undefined;
}

export function getTurnstileSecretKey(): string | undefined {
  const v = process.env.TURNSTILE_SECRET_KEY?.trim();
  return v || undefined;
}

export function getResendApiKey(): string | undefined {
  const v = process.env.RESEND_API_KEY?.trim();
  return v || undefined;
}

export function getContactToEmail(): string | undefined {
  const v = process.env.CONTACT_TO_EMAIL?.trim();
  return v || undefined;
}

export function getContactFromEmail(): string | undefined {
  const v = process.env.CONTACT_FROM_EMAIL?.trim();
  return v || undefined;
}

export function getUpstashConfig():
  | { url: string; token: string }
  | undefined {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (url && token) return { url, token };
  return undefined;
}

export function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}
