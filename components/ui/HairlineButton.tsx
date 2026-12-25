import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface HairlineButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "hairline";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
}

export function HairlineButton({
  children,
  href,
  onClick,
  variant = "hairline",
  className,
  type = "button",
  disabled = false,
  external = false,
}: HairlineButtonProps) {
  const styles = cn(
    "inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[2px] px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200",
    variant === "solid"
      ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
      : "border border-[var(--border-strong)] bg-transparent text-[var(--ink-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]",
    disabled && "cursor-not-allowed opacity-55",
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      suppressHydrationWarning
      onClick={onClick}
      disabled={disabled}
      className={styles}
    >
      {children}
    </button>
  );
}
