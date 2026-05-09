import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import {
  getContactFromEmail,
  getContactToEmail,
  getPublicSiteUrl,
  getResendApiKey,
  getTurnstileSecretKey,
  isProduction,
} from "@/lib/env";
import { limitContact } from "@/lib/rate-limit";

export const runtime = "nodejs";

const bodySchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  company: z.string().min(2).max(160),
  message: z.string().min(10).max(8000),
  website: z.string().optional(),
  turnstileToken: z.string().optional(),
});

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

async function verifyTurnstile(token: string | undefined): Promise<boolean> {
  const secret = getTurnstileSecretKey();
  if (!secret) {
    return !isProduction();
  }
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  });
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = await limitContact(ip);
  if (!rl.success) {
    return NextResponse.json(
      { error: { code: "rate_limited", message: "Too many requests" } },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { error: { code: "bad_request", message: "Invalid JSON" } },
      { status: 400 },
    );
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "validation_error", message: "Invalid payload" } },
      { status: 400 },
    );
  }

  const body = parsed.data;
  if (body.website && body.website.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const okTurnstile = await verifyTurnstile(body.turnstileToken);
  if (!okTurnstile) {
    return NextResponse.json(
      { error: { code: "turnstile_failed", message: "Verification failed" } },
      { status: 400 },
    );
  }

  const to = getContactToEmail();
  const from = getContactFromEmail();
  const apiKey = getResendApiKey();

  const subject = `New contact: ${body.company}`;
  const text = [
    `Name: ${body.name}`,
    `Email: ${body.email}`,
    `Company: ${body.company}`,
    "",
    body.message,
    "",
    `Source: ${getPublicSiteUrl()}`,
    `IP: ${ip}`,
  ].join("\n");

  if (!apiKey || !to || !from) {
    if (isProduction()) {
      return NextResponse.json(
        { error: { code: "misconfigured", message: "Email not configured" } },
        { status: 503 },
      );
    }
    console.info("[contact] dev capture (email not configured)", { subject, text });
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: body.email,
    subject,
    text,
  });

  if (error) {
    console.error("[contact] resend error", error);
    return NextResponse.json(
      { error: { code: "send_failed", message: "Could not send email" } },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
