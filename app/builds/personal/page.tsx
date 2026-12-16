import type { Metadata } from "next";
import KineticText from "@/components/ui/kinetic-text";
import Reveal from "@/components/ui/reveal";
import PageAtmosphere from "@/components/ui/page-atmosphere";
import MarketDepth from "@/components/visuals/market-depth";
import { getAllWorks } from "@/data/works";

export const metadata: Metadata = {
  title: "PERSONAL BUILDS â€” BUILDS â€” Bukya Naresh / CN2.DEV",
  description:
    "Independent systems, AI agents, tools and prototypes â€” personal engineering work with documented architecture and evidence.",
  alternates: { canonical: "/builds/personal" },
  openGraph: {
    images: ["opengraph-image"],
    title: "Personal Builds â€” BUILDS â€” Bukya Naresh / CN2.DEV",
    description:
      "Independent systems, AI agents, tools and prototypes with documented architecture and evidence.",
  },
};

function PersonalBuildCardEntry({
  name,
  tagline,
  description,
  tech,
  status,
  evidenceLabel,
  repoUrl,
  caseStudyUrl,
  liveUrl,
}: {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  status: string;
  evidenceLabel: string;
  repoUrl?: string;
  caseStudyUrl?: string;
  liveUrl?: string;
}) {
  return (
    <article className="relative group border border-line bg-surface/30 rounded-xl p-6 md:p-8 transition-colors hover:border-signal/50 hover:bg-surface/50">
      <header className="flex flex-wrap items-start justify-between gap-4 mb-4">
        <div>
          <span className="label-mono text-xs text-signal">INDEPENDENT BUILD</span>
          <h3 className="mt-1 display-condensed text-2xl md:text-3xl text-foreground">{name}</h3>
          <p className="mt-2 text-lg text-muted">{tagline}</p>
        </div>
        <span className="label-mono text-xs text-faint whitespace-nowrap">{status}</span>
      </header>
      <p className="text-base leading-relaxed text-muted mb-6">{description}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((t) => (
          <span key={t} className="px-3 py-1 text-xs label-mono border border-line bg-background rounded">
            {t}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
        <span className="label-mono text-xs text-faint">{evidenceLabel}</span>
        <div className="flex items-center gap-2">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="corner-ticks group inline-flex items-center gap-2 text-sm label-mono text-muted transition-colors hover:text-signal"
            >
              <span>LIVE SITE</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">â†’</span>
            </a>
          )}
          {caseStudyUrl && (
            <a
              href={caseStudyUrl}
              className="corner-ticks group inline-flex items-center gap-2 text-sm label-mono text-muted transition-colors hover:text-signal"
            >
              <span>CASE STUDY</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">â†’</span>
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="corner-ticks group inline-flex items-center gap-2 text-sm label-mono text-signal transition-colors hover:text-white"
            >
              <span>VIEW REPOSITORY</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">â†’</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function PersonalPage() {
  const allWorks = getAllWorks();
  const personal = allWorks.filter((w) => w.workCategory === "personal");

  return (
    <>
      <header className="relative overflow-hidden border-b border-line">
        <div className="grid-field absolute inset-0" />
        <PageAtmosphere variant="schematic" />
        <MarketDepth />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 md:pb-24 md:pt-40">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="label-mono text-signal">BUILDS / PERSONAL BUILDS</p>
              <p className="label-mono text-faint">INDEPENDENT SYSTEMS Â· EXPERIMENTS Â· TOOLS</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <KineticText className="display mt-8 text-[clamp(3rem,10vw,8rem)]" ariaLabel="PERSONAL">
              PERSONAL
            </KineticText>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              Independently developed systems, AI agents, tools and prototypes â€” personal engineering
              work exploring new paradigms, testing ideas, and building infrastructure for future
              products and projects. Each entry documents the problem, approach, architecture and
              current status.
            </p>
          </Reveal>
        </div>
      </header>

      <main className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8">
        <section aria-labelledby="personal-heading" className="space-y-16">
          <header>
            <h2 id="personal-heading" className="display-condensed text-3xl md:text-4xl">
              PERSONAL BUILDS
            </h2>
            <p className="mt-2 label-mono text-xs text-faint">
              {personal.length} BUILDS Â· ACTIVE DEVELOPMENT
            </p>
          </header>

          {personal.map((item) => {
            const liveLink = item.linksList.find((l) => l.type === "live");
            return (
              <PersonalBuildCardEntry
                key={item.id}
                name={item.title}
                tagline={item.categoryLabel}
                description={item.summary}
                tech={item.technologies}
                status={item.status}
                evidenceLabel={item.evidenceLabel}
                repoUrl={item.github}
                caseStudyUrl={`/works/${item.id}`}
                liveUrl={liveLink?.href}
              />
            );
          })}
        </section>
      </main>
    </>
  );
}

