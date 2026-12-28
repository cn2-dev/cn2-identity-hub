import type { Metadata } from 'next';
import KineticText from "@/components/ui/kinetic-text";
import Link from 'next/link';
import Reveal from '@/components/ui/reveal';
import PageAtmosphere from '@/components/ui/page-atmosphere';
import { ServicesFlowViz } from '@/components/services/service-schematics';
import PipelineFlow from "@/components/visuals/pipeline-flow";
import ServiceStudio from '@/components/services/service-studio';


export const metadata: Metadata = {
  title: 'Services â€” AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.DEV',
  description:
    'Level 1 B2B Offer: Financial and AI Workflow Automation for Businesses â€” reconciliation & reporting automation, financial data processing, workflow automation, API integrations, and operational dashboards. Defined-scope technical services grounded in verifiable evidence.',
  alternates: { canonical: '/services' },
  openGraph: {
    images: ["/opengraph-image"],
    title: 'Services â€” AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems — CN2.DEV',
    description:
      'Level 1 B2B Offer: Financial and AI Workflow Automation for Businesses â€” reconciliation & reporting automation, financial data processing, workflow automation, API integrations, and operational dashboards.',
  },
};

/*
 * Services page â€” client-facing offerings grounded in actual evidence.
 * The hero band shows how an engagement flows; the studio below lets a
 * visitor step through each offering and see what it actually delivers.
 */
export default function ServicesPage() {
  return (
    <>
      {/* ---- header ---- */}
      <section className='relative overflow-hidden border-b border-line'>
        <div className='grid-field absolute inset-0' aria-hidden='true' />
        <PageAtmosphere variant='flow' />
        <PipelineFlow />
        <div className='relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 md:pb-24 md:pt-40'>
          <Reveal>
            <div className='flex flex-wrap items-baseline justify-between gap-4'>
              <p className='label-mono text-muted'>
                SERVICES
              </p>
              <p className='label-mono text-faint'>CLIENT-FACING OFFERINGS
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <KineticText className='display mt-8 text-[clamp(3rem,10vw,8rem)]'>FINANCIAL AND AI WORKFLOW AUTOMATION FOR BUSINESSES</KineticText>
          </Reveal>
          <Reveal delay={200}>
            <p className='mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl'>
              Level 1 B2B Offer. Reconciliation &amp; reporting automation, financial data processing,
              workflow automation, API integrations, and operational dashboards â€” delivered as
              defined-scope technical services with reproducible artifacts and written limits.
            </p>
          </Reveal>
          <Reveal delay={280} focus>
            <div className='viz-frame mt-12 p-4 md:mt-16 md:p-6'>
              <div className='relative'>
                <ServicesFlowViz />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- interactive service studio ---- */}
      <section aria-label='Service offerings' className='py-16 md:py-24'>
        <div className='mx-auto max-w-[1440px] px-5 sm:px-8'>
          <Reveal>
            <h2 className='display text-3xl md:text-5xl'>HOW I CAN HELP</h2>
            <p className='label-mono text-faint'>DEFINED SCOPE Â· REPRODUCIBLE DELIVERABLES Â· WRITTEN LIMITS
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className='mt-12'>
              <ServiceStudio />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- service delivery process ---- */}
      <section aria-label='Service delivery process' className='border-t border-line'>
        <div className='mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20'>
          <Reveal>
            <h2 className='display text-2xl md:text-4xl'>SERVICE DELIVERY PROCESS</h2>
          </Reveal>
          <ol className='mt-10 max-w-3xl space-y-5'>
            {['DISCOVER', 'DEFINE', 'RESEARCH', 'SPECIFY', 'DESIGN', 'BUILD', 'TEST', 'VALIDATE', 'DELIVER', 'ITERATE'].map((step, i) => (
              <Reveal key={step} delay={i * 90}>
                <li className='flex items-baseline gap-6 border-b border-line pb-5'>
                  <span className='num-mono text-sm text-faint'>{String(i + 1).padStart(2, '0')}</span>
                  <span className='display text-2xl md:text-4xl'>{step}</span>
                  {i < 9 && (<span>+</span>)}
                </li>
              </Reveal>
            ))}
          </ol>
          <div className='mt-8 flex flex-wrap items-baseline justify-between gap-4'>
            <p className='label-mono text-faint'>
              Each stage has a clear output â€” requirements, tests, working software and
              written limits â€” so you always know what was built and what it proves.
            </p>
            <Link
              href='/how-i-work'
              className='label-mono border border-line-strong px-6 py-3 text-foreground transition-colors hover:border-signal hover:text-signal'
            >
              LEARN HOW I WORK â†’
            </Link>
          </div>
        </div>
      </section>

      {/* ---- 4-layer architectural blueprint & production reliability standard ---- */}
      <section aria-label='Architectural blueprint and reliability standard' className='border-t border-line'>
        <div className='mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24'>
          <Reveal>
            <div className='flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6'>
              <div>
                <p className='label-mono text-signal'>ENGINEERING STANDARD</p>
                <h2 className='display mt-2 text-3xl md:text-5xl text-foreground'>
                  4-LAYER ARCHITECTURAL BLUEPRINT
                </h2>
                <p className='mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg'>
                  Every system I build follows the same four layers, from infrastructure
                  to interface, so nothing is ad hoc and every boundary is inspectable.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className='mt-12 grid gap-6 md:grid-cols-4'>
              {[['Compute & Data Layer', 'OS memory ceilings, shared-memory ring buffers, SQLite WAL metering, mmap weight streaming.'], ['Deterministic Core', 'C11 runtime core, deterministic execution, int64 metering, zero-float accounting, pre-trade risk gates.'], ['AI & Agent Layer', 'Multi-agent orchestration, MCP tool standardization, LLM evals, human-in-the-loop gates, cost/latency controls.'], ['Full-Stack Interface Layer', 'HTTP /v1/chat/completions API, operational dashboards, reporting automation, client-facing portals.']].map(([name, desc], i) => (
                <div key={name} className='border border-line bg-surface p-6 rounded-lg card-depth'>
                  <h3 className='font-mono text-sm font-bold text-foreground mb-2'>{name}</h3>
                  <p className='text-sm leading-relaxed text-muted'>{desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className='mt-12 border border-line bg-surface/50 p-6 rounded-lg'>
              <p className='label-mono text-research'>PRODUCTION RELIABILITY STANDARD</p>
              <h3 className='display mt-2 text-2xl md:text-3xl text-foreground mb-6'>Eight non-negotiable controls</h3>
              <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
                {[['Unique agent identities', 'Every agent carries a verifiable identity; no anonymous automation.'], ['Least-privilege permissions', 'Agents and workers hold only the permissions they need, enforced at the OS layer.'], ['MCP tool standardization', 'Tool calls go through standardized Model Context Protocol interfaces, not ad hoc scripts.'], ['Legacy-system integration', 'Adapters bridge modern agents to existing C11/C++ and mainframe systems without rewriting them.'], ['Observability & logging', 'Every request, metering event, and state transition is logged for audit and replay.'], ['LLM evals', 'Model outputs are evaluated against deterministic fixtures before they reach production paths.'], ['Cost / latency controls', 'Token, CPU, and latency budgets are enforced per request and per tenant.'], ['Human-in-the-loop gates', 'State-changing actions require explicit human approval; nothing executes autonomously by default.']].map(([name, desc], i) => (
                  <div key={name} className='border-b border-line/50 pb-3 last:border-b-0'>
                    <p className='font-mono text-xs font-bold text-foreground mb-1'>{name}</p>
                    <p className='text-xs text-muted leading-relaxed'>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- engagement models ---- */}
      <section aria-label='Engagement models' className='border-t border-line'>
        <div className='mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20'>
          <Reveal>
            <h2 className='display text-2xl md:text-4xl'>ENGAGEMENT MODELS</h2>
          </Reveal>
          <div className='mt-12 grid gap-px bg-line md:grid-cols-2'>
            <div>
              <Reveal>
                <h3 className='display mt-4 text-xl'>FREELANCE & CONTRACT</h3>
              </Reveal>
              <p className='mt-4 text-base leading-relaxed text-muted'>
                I take on defined-scope technical projects: research prototypes,
                market-data tools, infrastructure analysis systems, and automation
                workflows. Every engagement ends with working software, reproducible
                artifacts, and written limitations.
              </p>
              <Link
                href='/opportunities/freelance'
                className='label-mono mt-6 inline-block border border-line-strong px-5 py-3 text-foreground transition-colors hover:border-signal hover:text-signal'
              >
                EXPLORE COLLABORATION â†’
              </Link>
            </div>
            <div>
              <Reveal>
                <h3 className='display mt-4 text-xl'>RESEARCH COLLABORATION</h3>
              </Reveal>
              <p className='mt-4 text-base leading-relaxed text-muted'>
                I&apos;m open to research collaboration on market structure, backtesting,
                data integrity, risk engineering, and infrastructure methods â€” working with
                people who value reproducible results and transparent methodology.
              </p>
              <Link
                href='/research'
                className='label-mono mt-6 inline-block border border-line-strong px-5 py-3 text-foreground transition-colors hover:border-research hover:text-research'
              >
                EXPLORE RESEARCH â†’
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- continue ---- */}
      <section aria-label='Continue' className='border-t border-line'>
        <div className='mx-auto max-w-[1440px] px-5 py-16 sm:px-8'>
          <Reveal>
            <div className='flex flex-wrap items-center justify-between gap-6'>
              <div>
                <p className='label-mono text-faint'>NEXT</p>
                <p className='display mt-2 text-2xl md:text-3xl'>BUILD CONFIDENCE THROUGH EVIDENCE</p>
              </div>
              <div className='flex flex-wrap gap-4'>
                <Link
                  href='/proof'
                  className='label-mono border border-line-strong px-6 py-3 text-foreground transition-colors hover:border-signal hover:text-signal'
                >
                  PROOF â†’
                </Link>
                <Link
                  href='/about'
                  className='label-mono border border-line-strong px-6 py-3 text-foreground transition-colors hover:border-signal hover:text-signal'
                >
                  ABOUT â†’
                </Link>
                <Link
                  href='/contact'
                  className='label-mono border border-line-strong px-6 py-3 text-foreground transition-colors hover:border-signal hover:text-signal'
                >
                  CONTACT â†’
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}


