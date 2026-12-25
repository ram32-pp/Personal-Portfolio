import { z } from "zod";
import type { InquiryPayload } from "@/types/portfolio";

export const INQUIRY_SCOPES = [
  "AI web app",
  "Data pipeline",
  "Business website",
  "Advisory or other",
] as const;

export const INQUIRY_TIMELINES = [
  "Urgent (2–4 weeks)",
  "Standard (1–2 months)",
  "Flexible",
] as const;

export const inquirySchema = z.object({
  scope: z
    .array(z.enum(INQUIRY_SCOPES))
    .min(1, "Select at least one project scope.")
    .max(2, "Select up to two primary scopes."),
  timeline: z.enum(INQUIRY_TIMELINES, {
    message: "Select a preferred timeline.",
  }),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(160, "Email address is too long.")
    .email("Enter a valid email address."),
  note: z
    .string()
    .trim()
    .min(10, "Add at least a brief 1–2 line summary (10+ characters).")
    .max(1500, "Keep the summary under 1,500 characters."),
  company_website: z.string().max(200).optional(),
});

export function formatInquiryBrief(data: InquiryPayload): string {
  return [
    "PROJECT BRIEF — RAM MAHARAJ",
    "--------------------------------",
    `Scope: ${data.scope.join(", ")}`,
    `Timeline: ${data.timeline}`,
    `Reply Email: ${data.email}`,
    "",
    "Summary:",
    data.note.trim(),
  ].join("\n");
}

/**
 * Validates whether a configured href is safe and ready to open.
 * Blocks placeholder tokens and unsafe URL protocols.
 */
export function isPlaceholderLink(href: string): boolean {
  return !href || (href.startsWith("[") && href.endsWith("]"));
}

export function isSafeHref(href: string): boolean {
  if (!href || isPlaceholderLink(href)) return false;
  if (href.startsWith("/") || href.startsWith("#")) return true;
  try {
    const parsed = new URL(href);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

export function getCanonicalSiteUrl(rawDomain: string): string {
  if (isPlaceholderLink(rawDomain)) {
    return "https://example.com";
  }
  const normalized = rawDomain.startsWith("http")
    ? rawDomain
    : `https://${rawDomain}`;
  try {
    return new URL(normalized).origin;
  } catch {
    return "https://example.com";
  }
}
