import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import {
  IBM_Plex_Mono,
  Instrument_Serif,
  Schibsted_Grotesk,
} from "next/font/google";
import "./globals.css";
import { SITE_PROFILE, buildPersonJsonLd } from "@/data/profile";
import { getCanonicalSiteUrl } from "@/lib/schema";
import { SpectrumProvider } from "@/components/system/SpectrumProvider";
import { NavShell } from "@/components/nav/NavShell";
import { CommandPalette } from "@/components/system/CommandPalette";
import { MagneticCursor } from "@/components/system/MagneticCursor";

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif-face",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-face",
  display: "swap",
});

const siteUrl = getCanonicalSiteUrl(SITE_PROFILE.domain);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ram Maharaj — AI Engineer",
    template: "%s · Ram Maharaj",
  },
  description:
    "AI engineer and Space Science student in Karachi. I build satellite monitoring tools, automation that cuts manual data entry, and fast websites for businesses.",
  openGraph: {
    title: "Ram Maharaj — AI Engineer",
    description:
      "I turn satellite data and messy documents into working software.",
    type: "website",
    url: siteUrl,
    siteName: SITE_PROFILE.publicName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Ram Maharaj — AI Engineer",
    description:
      "I turn satellite data and messy documents into working software.",
  },
};

const spectrumInitScript = `
(function(){
  try {
    document.documentElement.dataset.spectrum = 'optical';
    localStorage.removeItem('rm-spectrum');
  } catch (e) {
    document.documentElement.dataset.spectrum = 'optical';
  }
})();
`;

export default function RootLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  const jsonLd = JSON.stringify(buildPersonJsonLd()).replace(/</g, "\\u003c");

  return (
    <html
      lang="en"
      data-spectrum="optical"
      suppressHydrationWarning
      className={`${schibstedGrotesk.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body suppressHydrationWarning className="relative min-h-screen antialiased">
        <Script id="rm-spectrum-init" strategy="beforeInteractive">
          {spectrumInitScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        {/* Layer A: Ultra-fine tactile film/sensor grain */}
        <div
          aria-hidden="true"
          className="grain-layer pointer-events-none fixed inset-0 z-0"
        />

        <SpectrumProvider>
          <NavShell>{children}</NavShell>
          {modal}
          <CommandPalette />
          <MagneticCursor />
        </SpectrumProvider>
      </body>
    </html>
  );
}
