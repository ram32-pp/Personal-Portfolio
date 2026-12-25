"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import {
  INQUIRY_SCOPES,
  INQUIRY_TIMELINES,
  formatInquiryBrief,
  inquirySchema,
  isSafeHref,
} from "@/lib/schema";
import type {
  InquiryResponse,
  InquiryScope,
  InquiryTimeline,
} from "@/types/portfolio";
import { HairlineButton } from "@/components/ui/HairlineButton";
import { OrbitalArcsSvg } from "@/components/layout/OrbitalArcsSvg";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: SITE_PROFILE.linkedinUrl },
  { label: "GitHub", href: SITE_PROFILE.githubUrl },
  { label: "Upwork", href: SITE_PROFILE.upworkUrl },
  { label: "Fiverr", href: SITE_PROFILE.fiverrUrl },
].filter((link) => isSafeHref(link.href));

export function CommissionFooter() {
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  const [scopes, setScopes] = useState<InquiryScope[]>(["AI web app"]);
  const [timeline, setTimeline] = useState<InquiryTimeline>("Standard (1–2 months)");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "clipboard" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [clipboardText, setClipboardText] = useState<string>("");

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE_PROFILE.email).catch(() => {});
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2400);
  };

  const toggleScope = (item: InquiryScope) => {
    setScopes((prev) => {
      if (prev.includes(item)) {
        return prev.length === 1 ? prev : prev.filter((s) => s !== item);
      }
      if (prev.length >= 2) {
        return [prev[1], item];
      }
      return [...prev, item];
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});

    const parsed = inquirySchema.safeParse({
      scope: scopes,
      timeline,
      email,
      note,
      company_website: honeypot,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "note");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json()) as InquiryResponse;

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          const clean: Record<string, string> = {};
          for (const [k, v] of Object.entries(data.fieldErrors)) {
            if (typeof v === "string") clean[k] = v;
          }
          setFieldErrors(clean);
        }
        setErrorMsg(data.error ?? "Unable to send brief right now. Please email directly.");
        setStatus("error");
        return;
      }

      if (data.mode === "clipboard") {
        setClipboardText(
          data.formattedBrief ?? formatInquiryBrief(parsed.data)
        );
        setStatus("clipboard");
      } else {
        setStatus("sent");
        setEmail("");
        setNote("");
      }
    } catch {
      setClipboardText(formatInquiryBrief(parsed.data));
      setStatus("clipboard");
    }
  };

  const copyBriefText = () => {
    navigator.clipboard?.writeText(clipboardText).catch(() => {});
    setBriefCopied(true);
    window.setTimeout(() => setBriefCopied(false), 2400);
  };

  const mailtoFallbackHref = `mailto:${encodeURIComponent(
    SITE_PROFILE.email
  )}?subject=${encodeURIComponent("Project Brief — Ram Maharaj")}&body=${encodeURIComponent(
    clipboardText
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="ground-band surface-transition nav-gutter-pad relative z-10 scroll-mt-16 overflow-x-clip pt-20 pb-14 md:pt-24 md:pb-12"
    >
      <OrbitalArcsSvg variant="ground-d" />
      <div className="relative z-[2] mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12 xl:px-14">
        <h2
          id="contact-heading"
          className="max-w-[18ch] text-balance font-medium tracking-[-0.035em] text-[var(--ink-primary)]"
          style={{
            fontSize: "clamp(2.2rem, 4.8vw, 4rem)",
            lineHeight: 1.0,
          }}
        >
          Tell me what you’re building
        </h2>

        <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
          {SITE_PROFILE.availability}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-12 border-t border-[var(--border-hairline)] pt-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Email, Live Links Only, Legal Note */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-8">
              <button
                type="button"
                suppressHydrationWarning
                onClick={copyEmail}
                className="group flex w-full items-center justify-between gap-3 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-4 text-left transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
              >
                <span className="truncate text-[14.5px] font-medium tracking-[-0.01em] text-[var(--ink-primary)] tabular-mono">
                  {emailCopied ? "Copied to clipboard" : SITE_PROFILE.email}
                </span>
                {emailCopied ? (
                  <Check size={15} strokeWidth={1.5} className="shrink-0 text-[var(--accent)]" />
                ) : (
                  <Copy size={15} strokeWidth={1.25} className="shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)]" />
                )}
              </button>

              {SOCIAL_LINKS.length > 0 && (
                <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-3.5 text-[13.5px] font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span className="flex min-w-0 items-baseline gap-2.5">
                        <span>{link.label}</span>
                        {link.label === "LinkedIn" && (
                          <span className="truncate text-[12px] font-normal text-[var(--ink-muted)] tabular-mono">
                            linkedin.com/in/rammaharaj
                          </span>
                        )}
                      </span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.35}
                        className="shrink-0 text-[var(--ink-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <p className="text-[12.5px] leading-[1.6] text-[var(--ink-muted)]">
              {SITE_PROFILE.legalContactNote}
            </p>
          </div>

          {/* Right: Clean inline project brief */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              <input
                type="text"
                suppressHydrationWarning
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="pointer-events-none fixed -left-[9999px] h-0 w-0 opacity-0"
              />

              {/* Scope */}
              <div>
                <div className="mb-3 text-[12px] font-medium text-[var(--ink-muted)]">
                  Project type
                </div>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_SCOPES.map((item) => {
                    const active = scopes.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        suppressHydrationWarning
                        onClick={() => toggleScope(item)}
                        aria-pressed={active}
                        className={`rounded-full border px-4 py-2 text-[12.5px] font-medium transition-colors ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-hairline)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.scope && (
                  <p className="mt-2 text-[12px] text-[var(--code-num)]">
                    {fieldErrors.scope}
                  </p>
                )}
              </div>

              {/* Timeline */}
              <div>
                <div className="mb-3 text-[12px] font-medium text-[var(--ink-muted)]">
                  Timeline
                </div>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TIMELINES.map((item) => {
                    const active = timeline === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        suppressHydrationWarning
                        onClick={() => setTimeline(item)}
                        aria-pressed={active}
                        className={`rounded-full border px-4 py-2 text-[12.5px] font-medium transition-colors ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-hairline)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.timeline && (
                  <p className="mt-2 text-[12px] text-[var(--code-num)]">
                    {fieldErrors.timeline}
                  </p>
                )}
              </div>

              {/* Contact & Summary */}
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="brief-email"
                    className="mb-1.5 block text-[12px] font-medium text-[var(--ink-muted)]"
                  >
                    Your email
                  </label>
                  <input
                    id="brief-email"
                    type="email"
                    suppressHydrationWarning
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className="w-full border-b border-[var(--border-strong)] bg-transparent py-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-[12px] text-[var(--code-num)]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brief-note"
                    className="mb-1.5 block text-[12px] font-medium text-[var(--ink-muted)]"
                  >
                    Project summary
                  </label>
                  <textarea
                    id="brief-note"
                    suppressHydrationWarning
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Briefly describe what you are building and your goals"
                    className="w-full resize-none border-b border-[var(--border-strong)] bg-transparent py-2.5 text-[15px] leading-[1.6] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {fieldErrors.note && (
                    <p className="mt-1.5 text-[12px] text-[var(--code-num)]">
                      {fieldErrors.note}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <HairlineButton
                  type="submit"
                  variant="solid"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending…" : "Send project details"}
                </HairlineButton>

                {status === "sent" && (
                  <p role="status" aria-live="polite" className="text-[13px] font-medium text-[var(--accent)]">
                    Message sent — I’ll reply by email.
                  </p>
                )}

                {status === "error" && errorMsg && (
                  <p role="alert" className="text-[13px] text-[var(--code-num)]">
                    {errorMsg}
                  </p>
                )}
              </div>

              {status === "clipboard" && (
                <div className="space-y-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
                  <p className="text-[12.5px] font-medium text-[var(--ink-primary)]">
                    Preview mode: copy your brief or open it in your mail app.
                  </p>
                  <pre className="overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-[11px] leading-[1.6] text-[var(--ink-secondary)] tabular-mono">
                    {clipboardText}
                  </pre>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={copyBriefText}
                      className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[11.5px] font-medium text-[var(--ink-primary)] hover:border-[var(--accent)]"
                    >
                      {briefCopied ? (
                        <>
                          <Check size={12} strokeWidth={1.5} className="text-[var(--accent)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} strokeWidth={1.25} />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--ink-primary)] px-3.5 py-2 text-[11.5px] font-medium text-[var(--bg-canvas)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                    >
                      <Mail size={12} strokeWidth={1.25} />
                      <span>Open in Mail App</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Minimal legal footer bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-[12px] text-[var(--ink-muted)]">
          <span>{SITE_PROFILE.legalBarText}</span>
          <button
            type="button"
            suppressHydrationWarning
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowUp size={13} strokeWidth={1.5} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
