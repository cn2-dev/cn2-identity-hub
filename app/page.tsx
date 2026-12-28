import type { Metadata } from 'next';
import { site } from '@/data/site';
import EntryHero from '@/components/home/entry-hero';

export const metadata: Metadata = {
  title: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
  description:
    "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev. Bukya Naresh builds deterministic C11/Python runtimes, autonomous multi-agent platforms, quantitative execution engines, and low-latency systems.",
  alternates: { canonical: '/' },
  openGraph: {
    url: site.url,
    images: ["/opengraph-image"],
    title: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev",
    description:
      "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.Dev. Bukya Naresh builds deterministic C11/Python runtimes, autonomous multi-agent platforms, quantitative execution engines, and low-latency systems.",
    type: 'website',
  },
};


/**
 * Cinematic entry gateway â€” single-screen experience for route /.
 * 
 * Transforms the website into two connected experiences:
 * 
 * EXPERIENCE A â€” THE CINEMATIC ENTRY PAGE (route /)
 *   A premium dark computational entrance with 3D portal and human figure.
 *   Fits the viewport with no required scrolling.
 *   Primary CTA: ENTER CN2.DEV â†’ navigates to /hub, the digital headquarters.
 *
 * EXPERIENCE B â€” THE PROFESSIONAL PLATFORM (/hub and its destinations)
 *   Contains the full professional website: personal background, education,
 *   skills, projects, research, capabilities, certifications, contact.
 * 
 * The entry page introduces the identity. The headquarters routes to the
 * substance. Do not place every project, research article, capability, and
 * professional detail on the entry page.
 */
export default function HomePage() {
  // Entry page: / â€” cinematic gateway only
  // Other routes are rendered by their respective page components
  // (/about, /work, /research, etc.) via Next.js file-based routing
  // @entry-hero-v2 â€” cinematic gateway rendering
  return <EntryHero />;
}
