import type { Metadata } from "next";
import KineticText from "@/components/ui/kinetic-text";
import Reveal from "@/components/ui/reveal";
import PageAtmosphere from "@/components/ui/page-atmosphere";
import MarketDepth from "@/components/visuals/market-depth";
import ProjectCard from "@/components/work/project-card";
import { getAllWorks } from "@/data/works";

export const metadata: Metadata = {
  title: "PROJECTS â€” BUILDS â€” Bukya Naresh / CN2.DEV",
  description:
    "Standalone engineering and infrastructure research projects â€” verified systems with documented architecture, testing and evidence.",
  alternates: { canonical: "/builds/projects" },
  openGraph: {
    images: ["opengraph-image"],
    title: "Projects â€” BUILDS â€” Bukya Naresh / CN2.DEV",
    description:
      "Verified engineering and infrastructure projects with documented architecture and evidence.",
  },
};

function ProjectCardEntry({
  name,
  tagline,
  description,
  tech,
  status,
  evidenceLabel,
  repoUrl,
  caseStudyUrl,
  category = "PROJECT",
}: {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  status: string;
  evidenceLabel: string;
  repoUrl?: string;
  caseStudyUrl?: string;
  category?: string;
}) {
  return (
    <article className="relative group border border-line bg-surface/30 rounded-xl p-6 md:p-8 transition-colors hover:border-signal/50 hover:bg-surface/50">
      <header className="flex flex-wrap items-start justify-between gap-4 mb-4">
        <div>
          <span className="label-mono text-xs text-signal">{category}</span>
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

export default function ProjectsPage() {
  const allWorks = getAllWorks();
  const projects = allWorks.filter((w) => w.workCategory === "projects");

  return (
    <>
      <header className="relative overflow-hidden border-b border-line">
        <div className="grid-field absolute inset-0" />
        <PageAtmosphere variant="schematic" />
        <MarketDepth />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 md:pb-24 md:pt-40">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="label-mono text-signal">BUILDS / PROJECTS</p>
              <p className="label-mono text-faint">ENGINEERING & INFRASTRUCTURE RESEARCH</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <KineticText className="display mt-8 text-[clamp(3rem,10vw,8rem)]" ariaLabel="PROJECTS">
              PROJECTS
            </KineticText>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              Standalone engineering systems and infrastructure research projects â€” each documented
              from problem statement through architecture, implementation, testing, and verifiable
              evidence. These are substantial bodies of work with measurable outcomes.
            </p>
          </Reveal>
        </div>
      </header>

      <main className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8">
        <section aria-labelledby="projects-heading" className="space-y-16">
          <header>
            <h2 id="projects-heading" className="display-condensed text-3xl md:text-4xl">
              PROJECTS
            </h2>
            <p className="mt-2 label-mono text-xs text-faint">
              {projects.length} PROJECTS Â· VERIFIED ENGINEERING
            </p>
          </header>

          {projects.map((item) => (
            <ProjectCardEntry
              key={item.id}
              name={item.title}
              tagline={item.categoryLabel}
              description={item.summary}
              tech={item.technologies}
              status={item.status}
              evidenceLabel={item.evidenceLabel}
              repoUrl={item.github}
              caseStudyUrl={`/works/${item.id}`}
              category="PROJECT"
            />
          ))}
        </section>
      </main>
    </>
  );
}

