import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/contactSchema";
import { siteConfig } from "@/config/site";
import en from "@/messages/en.json";
import ar from "@/messages/ar.json";

export const runtime = "nodejs";

function contactMessages(locale: unknown) {
  return locale === "ar" ? ar : en;
}

async function verifyTurnstile(token: unknown, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // skip cleanly when absent
  if (typeof token !== "string" || !token) return false;
  const body = new URLSearchParams({
    secret,
    response: token,
    ...(ip ? { remoteip: ip } : {}),
  });
  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body },
  );
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

async function rateLimit(ip: string | null) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token || !ip) return true; // skip cleanly when absent
  try {
    const key = `contact:${ip}`;
    const incr = await fetch(`${url}/incr/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = (await incr.json()) as { result?: number };
    if ((data.result ?? 0) === 1) {
      await fetch(`${url}/expire/${encodeURIComponent(key)}/600`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    return (data.result ?? 0) <= 5;
  } catch (err) {
    console.error("[contact] rate limit error", err);
    return true;
  }
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip");
    let raw: Record<string, unknown>;

    if (contentType.includes("application/json")) {
      raw = await request.json();
    } else {
      const fd = await request.formData();
      raw = {
        name: fd.get("name"),
        company: fd.get("company"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        country: fd.get("country"),
        service: fd.getAll("service"),
        budget: fd.get("budget"),
        timeline: fd.get("timeline"),
        message: fd.get("message"),
        consent: fd.get("consent"),
        website: fd.get("website"),
        locale: fd.get("locale") ?? "en",
        startedAt: fd.get("startedAt"),
        turnstileToken: fd.get("cf-turnstile-response"),
      };
    }

    // Honeypot
    if (raw.website) {
      return NextResponse.json({ ok: true });
    }

    // Minimum fill time ≥ 3s
    if (typeof raw.startedAt === "string") {
      const started = Number(raw.startedAt);
      if (!Number.isNaN(started) && Date.now() - started < 3000) {
        return NextResponse.json({ ok: true });
      }
    }

    const parsed = contactSchema.safeParse({
      ...raw,
      consent:
        raw.consent === true ||
        raw.consent === "on" ||
        raw.consent === "true" ||
        raw.consent === "1",
      service: Array.isArray(raw.service)
        ? raw.service
        : raw.service
          ? [raw.service]
          : [],
    });

    if (!parsed.success) {
      if (!contentType.includes("application/json")) {
        const locale =
          typeof raw.locale === "string" && raw.locale ? raw.locale : "en";
        return NextResponse.redirect(
          new URL(`/${locale}/contact?error=1`, request.url),
          303,
        );
      }
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const turnstileOk = await verifyTurnstile(
      raw.turnstileToken ?? raw["cf-turnstile-response"],
      ip,
    );
    if (!turnstileOk) {
      return NextResponse.json(
        { ok: false, error: "turnstile" },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const m = contactMessages(data.locale);

    const allowed = await rateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        { ok: false, error: "rate_limit", message: m.contact.errors.rateLimit },
        { status: 429 },
      );
    }

    console.info("[contact] lead", {
      name: data.name,
      email: data.email,
      company: data.company,
      phone: data.phone,
      country: data.country,
      service: data.service,
      budget: data.budget,
      timeline: data.timeline,
      locale: data.locale,
      message: data.message,
    });

    if (!process.env.RESEND_API_KEY) {
      if (!contentType.includes("application/json")) {
        const locale = data.locale ?? "en";
        return NextResponse.redirect(
          new URL(`/${locale}/contact?error=unavailable`, request.url),
          303,
        );
      }
      return NextResponse.json(
        {
          ok: false,
          error: "unavailable",
          message: m.contact.errors.server,
        },
        { status: 503 },
      );
    }

    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: siteConfig.contact.noReply,
        to: siteConfig.contact.email,
        replyTo: data.email,
        subject: en.contact.emailSubject.replace("{name}", data.name),
        text: [
          `Name: ${data.name}`,
          `Company: ${data.company ?? "—"}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone ?? "—"}`,
          `Country: ${data.country}`,
          `Service: ${data.service.join(", ")}`,
          `Budget: ${data.budget || "—"}`,
          `Timeline: ${data.timeline || "—"}`,
          `Locale: ${data.locale ?? "en"}`,
          `Page: ${data.pageUrl ?? "—"}`,
          "",
          data.message,
        ].join("\n"),
      });
    } catch (err) {
      console.error("Resend error", err);
      if (!contentType.includes("application/json")) {
        const locale = data.locale ?? "en";
        return NextResponse.redirect(
          new URL(`/${locale}/contact?error=unavailable`, request.url),
          303,
        );
      }
      return NextResponse.json(
        {
          ok: false,
          error: "unavailable",
          message: m.contact.errors.server,
        },
        { status: 503 },
      );
    }

    if (!contentType.includes("application/json")) {
      const locale = data.locale ?? "en";
      return NextResponse.redirect(
        new URL(`/${locale}/contact?sent=1`, request.url),
        303,
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, message: en.contact.errors.server },
      { status: 500 },
    );
  }
}
