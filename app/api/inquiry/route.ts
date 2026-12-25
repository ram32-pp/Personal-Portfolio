import { NextRequest, NextResponse } from "next/server";
import { formatInquiryBrief, inquirySchema } from "@/lib/schema";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

/**
 * Best-effort per-IP in-memory rate limit.
 * Note: serverless instances do not share memory across warm/cold containers.
 */
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);

  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please wait a few minutes or email directly." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "note");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { ok: false, error: "Please review the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  // Silent honeypot drop
  if (parsed.data.company_website && parsed.data.company_website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "sent" }, { status: 200 });
  }

  const formattedBrief = formatInquiryBrief(parsed.data);
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim();
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Brief <onboarding@resend.dev>";

  // Graceful preview / local fallback when email credentials are not configured
  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { ok: true, mode: "clipboard", formattedBrief },
      { status: 200 }
    );
  }

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: parsed.data.email,
        subject: `Project Brief: ${parsed.data.scope.join(", ")} (${parsed.data.timeline})`,
        text: formattedBrief,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Email delivery service returned an error. Please email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, mode: "sent" }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to reach email delivery service. Please email directly.",
      },
      { status: 502 }
    );
  }
}
