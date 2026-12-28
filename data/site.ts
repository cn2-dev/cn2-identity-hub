export const site = {
  /** Primary brand â€” the professional entity is the person. */
  name: "CN2.DEV",
  /** Secondary brand â€” the digital platform. */
  identity: "BUKYA NARESH",
  /** System tag used in technical chrome. */
  system: "CN2",
  descriptor: "AI-NATIVE SYSTEMS ARCHITECT",
  subtitle: "MULTI-AGENT ORCHESTRATION Â· PRODUCTION AI SYSTEMS Â· FINANCIAL & AI WORKFLOW AUTOMATION",
  description:
    "AI-Native Systems Architect (CN2.DEV) — deterministic C11/Python runtimes, autonomous multi-agent platforms, quantitative execution engines, low-latency systems.",
  status: "OPEN TO SELECTED WORK Â· SYSTEMS Â· COLLABORATION",
  url: "https://cn2.is-a.dev",
  email: "bukyanaresh2003@gmail.com",
  links: {
    github: "https://github.com/cn2-dev",
    linkedin: "https://www.linkedin.com/in/bukya-cn2-dev",
    orcid: "https://orcid.org/0009-0007-7269-1583",
    contra: "https://contra.com/naresh_cn2",
    twitter: "https://x.com/mr_cn2",
    email: "mailto:bukyanaresh2003@gmail.com",
    phone: "tel:+91XXXXXXXXXX",
    whatsapp: "https://wa.me/XXXXXXXXXX",
  },
  repos: {
    apex: "https://github.com/cn2-dev/apex-quant-engine",
    atos: "https://github.com/cn2-dev/automated_trading_os",
    qmdr: "https://github.com/cn2-dev/quant-market-data-replay",
    qrsip: "https://github.com/cn2-dev/quant-research-strategy-intelligence-platform",
    billingGateway: "https://github.com/CloudOps-Financial-Platform/billing-data-gateway",
  },
} as const;

/** A single navigable destination. */
export interface NavLeaf {
  label: string;
  href: string;
  code: string;
}

/** A primary nav entry â€” optionally a mega-menu group with children. */
export interface NavItem extends NavLeaf {
  children?: NavLeaf[];
}

/**
 * Primary navigation (spec Â§20, IA v5).
 *
 * The six primary destinations, in journey order:
 * BUILDS Â· SERVICES Â· EDUCATION & CREDENTIALS Â· OPEN TO Â· ABOUT Â· CONTACT.
 *
 * The top bar itself stays minimal (brand Â· search Â· theme) â€” this registry
 * is what the footer index, /links and the command palette render, so the
 * names and the order must match the hub exactly.
 */
export const primaryNav: NavItem[] = [
  {
    label: "BUILDS",
    href: "/works",
    code: "01",
    children: [
      { label: "BUILDS", href: "/works", code: "01" },
      { label: "PRODUCTS", href: "/works/products", code: "01A" },
      { label: "PROJECTS", href: "/works/projects", code: "01B" },
      { label: "INDEPENDENT BUILDS", href: "/works/personal-builds", code: "01C" },
      { label: "CASE STUDIES", href: "/case-studies", code: "02" },
      { label: "CAPABILITIES", href: "/about#capability-map", code: "03" },
      { label: "PROOF", href: "/proof", code: "09" },
    ],
  },
  { label: "SERVICES", href: "/services", code: "20" },
  { label: "EDUCATION & CREDENTIALS", href: "/credentials", code: "07" },
  {
    label: "OPEN TO",
    href: "/opportunities",
    code: "06",
    children: [
      { label: "OPEN TO", href: "/opportunities", code: "06" },
      { label: "CAREER & ROLES", href: "/opportunities/career", code: "06A" },
      { label: "FREELANCE", href: "/opportunities/freelance", code: "13" },
      { label: "COLLABORATE", href: "/opportunities/collaborate", code: "14" },
      { label: "PARTNERSHIPS", href: "/opportunities/partnerships", code: "15" },
    ],
  },
  { label: "ABOUT", href: "/about", code: "10" },
  { label: "CONTACT", href: "/contact", code: "16" },
];

/** Secondary destinations â€” carried by the footer index, /links and the command palette. */
export const secondaryNav: NavItem[] = [
  { label: "TESTIMONIALS", href: "/testimonials", code: "21" },
  { label: "CV", href: "/cv", code: "18" },
  { label: "LINKS", href: "/links", code: "19" },
  { label: "PRIVACY", href: "/privacy", code: "22" },
  { label: "TERMS", href: "/terms", code: "23" },
];

/** The professional action, kept visually distinct from navigation. */
export const workRoute = { label: "WORK WITH ME", href: "/work-with-me", code: "17" } as const;

/**
 * Flat index of every destination â€” the single source of truth for the footer
 * index and the command palette. Ordered to match the primary nav, then the
 * secondary destinations the bar does not carry.
 */
export const allRoutes: NavLeaf[] = [
  { label: "HOME", href: "/", code: "00" },
  { label: "UNIVERSE HUB", href: "/hub", code: "HUB" },
  ...primaryNav.flatMap((item) =>
    item.children ? item.children : [{ label: item.label, href: item.href, code: item.code }]
  ),
  ...secondaryNav.flatMap((item) =>
    item.children ? item.children : [{ label: item.label, href: item.href, code: item.code }]
  ),
  { label: workRoute.label, href: workRoute.href, code: workRoute.code },
  { label: "PROJECT WORLDS", href: "/work", code: "01D" },
];

/** Deduplicated route index (a group landing href can repeat as a child). */
export const indexRoutes: NavLeaf[] = allRoutes.filter(
  (route, i, arr) => arr.findIndex((r) => r.href === route.href) === i
);

/** Legacy alias retained for existing imports. */
export const navRoutes = indexRoutes;

export const utilityLinks = [
  { label: "GITHUB", href: site.links.github, external: true },
  { label: "LINKEDIN", href: site.links.linkedin, external: true },
  { label: "EMAIL", href: site.links.email, external: true },
  { label: "CV", href: "/cv", external: false },
] as const;

/** True when a nav item should be marked active for the current pathname. */
export function isActiveRoute(pathname: string, href: string): boolean {
  const base = href.split("#")[0];
  if (base === "/") return pathname === "/";
  return pathname === base || pathname.startsWith(`${base}/`);
}

/** True when any leaf of a nav item (or the item itself) is active. */
export function isActiveNavItem(pathname: string, item: NavItem): boolean {
  if (isActiveRoute(pathname, item.href)) return true;
  return item.children?.some((c) => isActiveRoute(pathname, c.href)) ?? false;
}


