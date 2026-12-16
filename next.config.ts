import type { NextConfig } from "next";

/**
 * Information architecture — the WORK migration, then the Builds destination.
 *
 * WORK is the project catalogue (/work/<project> = product overview) with the
 * deep proof at /case-studies/<project>.
 *
 * Two generations of URL live side by side and both have to keep working:
 *
 *   /builds/<legacy-project> → /work/<project>
 *       /builds was the project catalogue before it became a three-section
 *       destination (128f514). That commit removed the blanket
 *       `/builds/:project` rule together with the top-level `/builds` one.
 *       Dropping the top-level rule was correct — /builds is a real page now —
 *       but dropping the deep-link rule stranded every old project URL on a
 *       404. The twelve slugs below are listed explicitly rather than as a
 *       `:project` wildcard because redirects are checked before the
 *       filesystem: a wildcard would shadow the live
 *       /builds/products|projects|personal pages.
 *
 *   /certifications → /credentials (canonical since v4; the v3 direction is
 *                     removed to avoid a redirect loop)
 *   /quant[/*] → their /work homes
 *   /career, /about/capabilities → /about#capability-map
 *
 * The headquarters lives at /hub.
 */

/** Project slugs that were reachable under /builds/ before the v4 migration. */
const LEGACY_BUILD_SLUGS = [
  "apex-quant-engine",
  "automated-trading-os",
  "billing-data-gateway",
  "bustub-engine",
  "crypto-platform",
  "forex-platform",
  "ifm-costintel",
  "market-data-replay",
  "qrsip",
  "sentiment-stream",
  "strata-engine",
  "systems-kernel",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      ...LEGACY_BUILD_SLUGS.map((slug) => ({
        source: `/builds/${slug}`,
        destination: `/work/${slug}`,
        permanent: true,
      })),
      { source: "/certifications", destination: "/credentials", permanent: true },
      { source: "/quant", destination: "/work", permanent: true },
      { source: "/quant/apex-quant-engine", destination: "/work/apex-quant-engine", permanent: true },
      { source: "/quant/automated-trading-os", destination: "/work/automated-trading-os", permanent: true },
      { source: "/career", destination: "/about#capability-map", permanent: true },
      { source: "/capabilities", destination: "/about#capability-map", permanent: true },
      { source: "/about/capabilities", destination: "/about#capability-map", permanent: true },
      { source: "/resume/systems-backend", destination: "/resume", permanent: true },
      { source: "/resume/ai-engineer", destination: "/resume", permanent: true },
      { source: "/resume/quantitative-developer", destination: "/resume", permanent: true },
      // Laboratory and Research pages were removed in ef4e445, but dozens of
      // evidence / archive links across the site still point at them. Land
      // those on the journal (research writing) and the catalogue (experiments
      // became builds) instead of stranding them on a 404. permanent:false =>
      // 307, because the QA runner is Windows PowerShell 5.1 (.NET Framework),
      // whose HttpWebRequest cannot follow the 308 that permanent:true emits.
      { source: "/research", destination: "/articles", permanent: false },
      { source: "/research/:slug", destination: "/articles", permanent: false },
      { source: "/lab", destination: "/builds", permanent: false },
      { source: "/lab/:slug", destination: "/builds", permanent: false },
      { source: "/open-verse", destination: "https://open-verse.go-live.me/", permanent: true },
    ];
  },
};

export default nextConfig;
