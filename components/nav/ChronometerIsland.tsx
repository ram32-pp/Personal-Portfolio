"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { RadarCornerTicks } from "./IdentityOrbIsland";

interface ClockSnapshot {
  hms: string;
  hm: string;
  hour: number;
}

const SERVER_SNAPSHOT: ClockSnapshot = {
  hms: "--:--:--",
  hm: "--:--",
  hour: -1,
};

function readKhiSnapshot(date: Date): ClockSnapshot {
  const hms = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE_PROFILE.timezone,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);

  const hourStr = hms.slice(0, 2);
  const hour = Number.parseInt(hourStr, 10);
  return {
    hms,
    hm: hms.slice(0, 5),
    hour: Number.isNaN(hour) ? -1 : hour,
  };
}

// Single shared module-level cached snapshot & interval so getSnapshot is always
// referentially stable between 1000ms ticks (prevents React 19 infinite-loop warnings).
let cachedSnapshot: ClockSnapshot = SERVER_SNAPSHOT;
let subscriberCount = 0;
let timerId: number | null = null;
const listeners = new Set<() => void>();

function tickSnapshot() {
  const next = readKhiSnapshot(new Date());
  if (next.hms !== cachedSnapshot.hms) {
    cachedSnapshot = next;
    listeners.forEach((listener) => listener());
  }
}

function subscribeToSecond(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  subscriberCount += 1;

  if (timerId === null) {
    cachedSnapshot = readKhiSnapshot(new Date());
    timerId = window.setInterval(tickSnapshot, 1000);
  }

  return () => {
    listeners.delete(onStoreChange);
    subscriberCount -= 1;
    if (subscriberCount === 0 && timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };
}

function getClientSnapshot(): ClockSnapshot {
  return cachedSnapshot;
}

function getServerSnapshot(): ClockSnapshot {
  return SERVER_SNAPSHOT;
}

function getTimezoneOffsetMinutes(date: Date, timeZone: string): number {
  const utcStr = date.toLocaleString("en-US", { timeZone: "UTC" });
  const tzStr = date.toLocaleString("en-US", { timeZone });
  return Math.round(
    (new Date(tzStr).getTime() - new Date(utcStr).getTime()) / 60000
  );
}

function formatOffsetDiff(diffMinutes: number): string {
  if (diffMinutes === 0) return "SAME AS KHI";
  const sign = diffMinutes > 0 ? "+" : "-";
  const abs = Math.abs(diffMinutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m > 0 ? `${sign}${h}H${m}M VS KHI` : `${sign}${h}H VS KHI`;
}

interface ChronometerIslandProps {
  expanded: boolean;
  inMobileDrawer?: boolean;
}

/**
 * Island 3: Live Karachi (PKT) studio chronometer with pulsing beacon dot,
 * solar day/night cue, and click-to-compare visitor local timezone offset for 4.5s.
 */
export function ChronometerIsland({
  expanded,
  inMobileDrawer = false,
}: ChronometerIslandProps) {
  const snapshot = useSyncExternalStore(
    subscribeToSecond,
    getClientSnapshot,
    getServerSnapshot
  );
  const [comparing, setComparing] = useState(false);
  const [localInfo, setLocalInfo] = useState<{
    time: string;
    label: string;
    offset: string;
  } | null>(null);

  useEffect(() => {
    if (!comparing) return;
    const timeout = window.setTimeout(() => {
      setComparing(false);
    }, 4500);
    return () => window.clearTimeout(timeout);
  }, [comparing]);

  const handleToggleCompare = () => {
    if (comparing) {
      setComparing(false);
      return;
    }
    const now = new Date();
    const tz =
      Intl.DateTimeFormat().resolvedOptions().timeZone || SITE_PROFILE.timezone;
    const time = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);
    const shortCity = (tz.split("/").pop() || "LOCAL")
      .replace(/_/g, " ")
      .toUpperCase()
      .slice(0, 10);
    const khiOffset = getTimezoneOffsetMinutes(now, SITE_PROFILE.timezone);
    const userOffset = getTimezoneOffsetMinutes(now, tz);
    setLocalInfo({
      time,
      label: shortCity,
      offset: formatOffsetDiff(userOffset - khiOffset),
    });
    setComparing(true);
  };

  const isDaytime = snapshot.hour >= 6 && snapshot.hour < 18;
  const showExpanded = inMobileDrawer || expanded;

  return (
    <button
      type="button"
      data-nav-island="chronometer"
      suppressHydrationWarning
      onClick={handleToggleCompare}
      aria-label={
        comparing && localInfo
          ? `Your local time ${localInfo.time} ${localInfo.label} (${localInfo.offset}). Click for Karachi time.`
          : `Current Karachi time ${snapshot.hms} PKT. Click to compare with your local time.`
      }
      title={comparing ? "Click to show Karachi PKT" : "Click to compare local time"}
      className={
        inMobileDrawer
          ? "group flex w-full items-center justify-between rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 px-3 py-2 text-left text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          : `vernier-island group relative flex h-[56px] items-center overflow-hidden rounded-[12px] text-left text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)] ${
              showExpanded ? "w-[204px] px-3" : "w-[56px] justify-center px-1"
            }`
      }
    >
      {!inMobileDrawer && <RadarCornerTicks />}

      {!showExpanded ? (
        /* Collapsed 56×56 uncluttered stacked chronometer readout */
        <span className="flex flex-col items-center justify-center gap-[3px] leading-none tabular-mono">
          <span className="flex items-center gap-[5px]">
            <span
              aria-hidden="true"
              className="beacon-dot h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--accent)]"
            />
            <span className="text-[11px] font-medium tracking-[0.01em] text-[var(--ink-primary)]">
              {comparing && localInfo ? localInfo.time : snapshot.hm}
            </span>
          </span>
          <span className="text-[9px] font-medium tracking-[0.12em] text-[var(--ink-muted)]">
            {comparing && localInfo ? "LOC" : "PKT"}
          </span>
        </span>
      ) : (
        /* Expanded 204px / Mobile drawer horizontal readout */
        <span className="flex w-full items-center justify-between gap-2 overflow-hidden whitespace-nowrap tabular-mono">
          <span className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="beacon-dot h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--accent)]"
            />
            {comparing && localInfo ? (
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="truncate text-[10.5px] font-medium tracking-[0.03em] text-[var(--ink-primary)]">
                  {localInfo.label} · {localInfo.time}
                </span>
                <span className="text-[9px] tracking-[0.06em] text-[var(--accent)]">
                  {localInfo.offset}
                </span>
              </span>
            ) : (
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-[10.5px] font-medium tracking-[0.02em] text-[var(--ink-primary)]">
                  KHI · {snapshot.hms}
                </span>
                <span className="text-[9px] tracking-[0.08em] text-[var(--ink-muted)]">
                  PKT · UTC+5
                </span>
              </span>
            )}
          </span>

          {snapshot.hour >= 0 && (
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface)]/80 text-[var(--accent)]"
            >
              {isDaytime ? (
                <Sun size={11.5} strokeWidth={1.75} />
              ) : (
                <Moon size={11.5} strokeWidth={1.75} />
              )}
            </span>
          )}
        </span>
      )}
    </button>
  );
}
