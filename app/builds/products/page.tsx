import type { Metadata } from "next";
import KineticText from "@/components/ui/kinetic-text";
import Reveal from "@/components/ui/reveal";
import PageAtmosphere from "@/components/ui/page-atmosphere";
import MarketDepth from "@/components/visuals/market-depth";
import { getAllWorks, WORK_CATEGORIES } from "@/data/works";

export const metadata: Metadata = {
  title: "PRODUCTS & PLATFORMS â€” BUILDS â€” Bukya Naresh / CN2.DEV",
  description:
    "Commercial products and platforms â€” verified systems with documented architecture, capabilities and evidence.",
  alternates: { canonical: "/builds/products" },
  openGraph: {
    images: ["opengraph-image"],
    title: "Products & Platforms â€” BUILDS â€” Bukya Naresh / CN2.DEV",
    description:
      "Verified commercial products and platforms with documented architecture and evidence.",
  },
};

function ProductEntry({
  name,
  tagline,
  description,
  tech,
  status,
  evidenceLabel,
  repoUrl,
  caseStudyUrl,
  liveUrl,
  category = "PRODUCT",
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

export default function ProductsPage() {
  const allWorks = getAllWorks();
  const products = allWorks.filter((w) => w.workCategory === "products");

  return (
    <>
      <header className="relative overflow-hidden border-b border-line">
        <div className="grid-field absolute inset-0" />
        <PageAtmosphere variant="schematic" />
        <MarketDepth />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 md:pb-24 md:pt-40">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="label-mono text-signal">BUILDS / PRODUCTS & PLATFORMS</p>
              <p className="label-mono text-faint">COMMERCIAL PRODUCTS Â· VERIFIED DELIVERY</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <KineticText className="display mt-8 text-[clamp(3rem,10vw,8rem)]" ariaLabel="PRODUCTS">
              PRODUCTS
            </KineticText>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              Commercial products and platforms built for production use â€” each documented from the
              original problem through architecture, implementation, testing, and verifiable evidence.
              These are systems delivered to clients or deployed in live environments.
            </p>
          </Reveal>
        </div>
      </header>

      <main className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8">
        <section aria-labelledby="products-heading" className="space-y-8">
          <header>
            <h2 id="products-heading" className="display-condensed text-3xl md:text-4xl">
              PRODUCTS & PLATFORMS
            </h2>
            <p className="mt-2 label-mono text-xs text-faint">
              {products.length} PRODUCTS Â· VERIFIED ARCHITECTURES
            </p>
          </header>

          {products.map((item) => {
            const liveLink = item.linksList.find((l) => l.type === "live");
            const repoLink = item.linksList.find((l) => l.type === "github");
            return (
              <ProductEntry
                key={item.id}
                name={item.title}
                tagline={item.categoryLabel}
                description={item.summary}
                tech={item.technologies}
                status={item.status}
                evidenceLabel={item.evidenceLabel}
                repoUrl={item.github ?? repoLink?.href}
                caseStudyUrl={`/works/${item.id}`}
                liveUrl={liveLink?.href}
                category="PRODUCT"
              />
            );
          })}
        </section>
      </main>
    </>
  );
}

