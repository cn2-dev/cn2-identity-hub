import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import "./premium.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import CommandPalette from "@/components/layout/command-palette";
import PageTransition from "@/components/layout/page-transition";
import SiteAmbience from "@/components/layout/site-ambience";
import StageVFX from "@/components/cinematic/stage-vfx";
import PremiumLayer from "@/components/cinematic/premium-layer";
import MotionEngine from "@/components/motion/motion-engine";
import BackButton from "@/components/layout/back-button";
import ScrollProgress from "@/components/layout/scroll-progress";
import { site } from "@/data/site";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cn2.is-a.dev"),
  title: {
    default: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
    template: "%s — AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
  },
  description:
    "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev. Bukya Naresh builds deterministic C11/Python runtimes, autonomous multi-agent platforms, quantitative execution engines, and low-latency systems.",
  alternates: { canonical: "/" },
  keywords: [
    "AI-Native Systems Architect",
    "CN2.DEV",
    "deterministic runtimes",
    "C11 systems engineering",
    "autonomous multi-agent platforms",
    "quantitative execution engines",
    "low-latency systems",
    "high-performance computing",
    "Bukya Naresh",
    "CN2",
  ],
  authors: [{ name: "Bukya Naresh" }],
  creator: "Bukya Naresh",
  openGraph: {
    url: "https://cn2.is-a.dev",
    images: ["/opengraph-image"],
    title: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
    description:
      "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev. deterministic C11/Python runtimes, autonomous multi-agent platforms, quantitative execution engines, low-latency systems.",
    type: "website",
    siteName: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
    description:
      "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev. deterministic C11/Python runtimes, autonomous multi-agent platforms, quantitative execution engines, low-latency systems.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
    { media: "(prefers-color-scheme: light)", color: "#eef2f9" },
  ],
};

const themeInit = `(function(){try{var t=localStorage.getItem('ni-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.classList.toggle('dark',t==='dark');}catch(e){document.documentElement.classList.add('dark');}})();`;

/** Structured data — only what the site can substantiate: identity and profiles. */
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Person",
            "@id": `${site.url}/#person`,
            name: "Bukya Naresh",
            url: site.url,
            jobTitle: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
            sameAs: [site.links.github, site.links.linkedin],
        },
        {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            name: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
            url: site.url,
            publisher: { "@id": `${site.url}/#person` },
        },
    ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${archivo.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="label-mono fixed left-4 top-4 z-[100] -translate-y-24 bg-signal px-4 py-2 text-white transition-transform focus:translate-y-0 print:hidden"
          >
            Skip to content
          </a>
          <Navbar />
          <CommandPalette />
          <SiteAmbience />
          <StageVFX />
          <PremiumLayer />
          <ScrollProgress />
          <MotionEngine />
          <PageTransition>
            <main id="main">{children}</main>
          </PageTransition>
          <Footer />
          <BackButton />
        </ThemeProvider>
      </body>
    </html>
  );
}


