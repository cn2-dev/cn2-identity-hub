# CN2.DEV Design-System Refinement â€” Audit Report

**Date:** Fri Oct 30 2026  
**Repo:** `C:\Users\nares\Workspace\cn2-identity-hub`  
**Branch/state:** Working tree clean at start; all changes uncommitted  
**Verification:** `npm run lint` (clean), `npm run build` (95 routes, clean), QA suites pass, rendered-page inspection clean

---

## Objective

Perform a global design-system refinement of the CN2.DEF website to remove:

1. **Decorative numbering** (e.g. `DOMAIN / 02 â€” RESEARCH`, `SECTION / 03 â€” LAB`, `01 / COMMERCIAL & PLATFORM SYSTEMS`, big `01/02/03` category numbers, `NN â€”` eyebrow numbers) â€” keep numbering only for genuinely ordered sequences.
2. **Redundant `ILLUSTRATIVE`/artwork captions** â€” preserve required disclosures (synthetic datasets, simulated/backtest/paper-trading classifications, chart axis/legend/unit info, data sources and limitations).
3. **Self-referential design commentary** (text describing the site's own 3D/cinematic/visual design) â€” remove, do not rename.

While preserving: dark cinematic backgrounds, grid environments, 3D/particle/SVG visuals, red/blue/cyan accents, typography, animations, light/dark themes, per-page distinct compositions, and all meaningful technical/scientific disclosures.

---

## Summary of changes

| Category | What changed | Files touched |
|---|---|---|
| A. Page-eyebrow numbering | Dropped `NN â€”` from `SECTION/DOMAIN/CHANNEL/INDEX/PATH/CV / NN â€” LABEL` eyebrows; kept plain label | 17 page files |
| B. Works-category numbering | Removed `number` field from `WORK_CATEGORIES`, big `01/02/03` category doors, `TIER N â€”` caption, `01./02./03.` CTA prefixes, per-project `{index}` hero eyebrows | `data/works.ts`, `components/work/category-doors.tsx`, `components/work/category-catalogue.tsx`, `app/works/page.tsx`, `app/works/{products,projects,personal-builds}/page.tsx`, `components/{case-study,projects,work}/*.tsx` |
| C. Illustrative captions | Dropped `ILLUSTRATIVE â€” â€¦` artwork labels and `IllustrativeTag` corner badges; kept synthetic-series / not-a-measurement disclosures | `components/lab/market-timeline.tsx`, `components/research/research-archive.tsx`, `app/research/[research]/page.tsx`, `components/hub/visuals/personal-visual.tsx`, `components/projects/tier-two-signatures.tsx`, `components/work/flagship-instrument.tsx`, `components/work/tier-two-case-study.tsx`, `components/services/service-schematics.tsx`, `data/services.ts`, `app/services/[slug]/page.tsx`, `components/services/service-studio.tsx` |
| D. Self-referential design text | Removed `3D VOL-SURFACE`, `GRID: 3D PARAMETRIC`, `PROJECTED 3D â€¦ BUILT-IN`, `PANEL ART IS SCHEMATIC REPRESENTATION`, `GENERATIVE ARTIFACT`, `3D DENSITY DISTRIBUTION`, `ABOUT / IDENTITY / 001` hero metadata | `components/home/entry-hero.tsx`, `app/lab/page.tsx`, `app/research/page.tsx`, `app/about/page.tsx`, `data/lab.ts`, `data/capabilities.ts` |
| E. QA scripts | Updated assertions that enforced removed patterns | `scripts/qa/hub-check.ps1`, `scripts/qa/world-check.ps1` |

---

## Preserved-by-design numbering (intentionally kept)

These represent genuine ordered sequences or required position indicators, so they were **not** touched:

- Research methodology spine (7 stages) â€” `app/research/page.tsx` `MethodSpine`
- Chapter/section sequence numbers on `/about` (`SECTION / {index}` chapters 001â€“008)
- Chronological career timeline `<ol>` on `/works` (`{String(i+1).padStart(2,"0")}`)
- Ordered process lists: service `PROCESS` `<ol>`, freelance "how to start", collaborate governance, work-with-me starting point
- `ENTRY NN / TOTAL` position indicators
- `S{i+1}` credentials learning-map sequence
- Experiment `STAGE`/`GATES` counters (`components/lab/experiment-explorer.tsx`)
- `ERROR / 404 â€” NOT FOUND` (label without decorative numbering)
- `LAB / SURF-01`, `LAB / EXP-01` etc. in **code comments only** (not rendered)
- `num-mono` class itself and chart axes / metric values (genuinely quantitative, not decorative)

---

## Route-by-route audit

### Inspected routes (all 43 `app/**/page.tsx` routes)

| Route | Inspected | Changed | Intentionally preserved | Remaining inconsistencies |
|---|---|---|---|---|
| `/` (hub) | âœ“ | Removed hub illustrative caption / eyebrow numbering enforcement | Chapter sequence, `code` keys (non-visible) | â€” |
| `/about` | âœ“ | Removed `ABOUT / IDENTITY / 001` hero metadata â†’ `ABOUT / IDENTITY` | Chapter sequence `001`â€“`008`, `SECTION / {index}` | â€” |
| `/articles` | âœ“ | Removed `DOMAIN / 04 â€” ARTICLES`, lead `{index}` big number, index `{a.index}` | Date/category/readingTime metadata | â€” |
| `/articles/[article]` | âœ“ | Removed `NOTE {article.index}` | Body section ordinals `01`/`02`â€¦ (genuine sequence) | â€” |
| `/capabilities` | âœ“ | Removed `SECTION / 07 â€” CAPABILITIES` | â€” | â€” |
| `/case-studies` | âœ“ | Removed `SECTION / 02 â€” CASE STUDIES`, `STUDY / {index}`, `ILLUSTRATIVE` taxonomy | `BACKTEST`/`SIMULATION`/`SELF-BENCHMARK`/`TEST SUITE` provenance labels | â€” |
| `/case-studies/[project]` | âœ“ | Removed `CASE STUDY / {index}`, `BUILD / {project.index}`, `02/03/â€¦` section headings, `LAYER 0x`, `CHALLENGE 0x`, `CASE 0x` | Chapter nav sequence numbers `01`â€“`12` (genuine sequence) | â€” |
| `/contact` | âœ“ | Removed `CHANNEL / 12 â€” CONTACT` | `01`/`02`/`03` "what to include" (genuine sequence) | â€” |
| `/credentials` | âœ“ | â€” | `S1â€“Sn` learning-map sequence | â€” |
| `/cv` | âœ“ | Removed `CV / 01 â€” HEADER` | `code` section labels (CV section codes) | â€” |
| `/error` / 404 | âœ“ | â€” | `ERROR / 404 â€” NOT FOUND` (label preserved) | â€” |
| `/how-i-work` | âœ“ | Removed `SECTION / 17 â€” HOW I WORK` | `01`â€“`04` starting-point sequence | â€” |
| `/hub` | âœ“ | â€” | `code` keys non-visible (drive ambients/anchors) | â€” |
| `/identity` | âœ“ | Removed `SECTION / 10 â€” IDENTITY` | â€” | â€” |
| `/intelligence` | âœ“ | Removed `DOMAIN / 06 â€” INTELLIGENCE`, `{p.index}` | â€” | â€” |
| `/lab` | âœ“ | Removed `SECTION / 03 â€” LAB`, `PANEL ART IS SCHEMATICâ€¦`, `PROJECTED 3D â€¦ BUILT-IN`, `ILLUSTRATIVE` badge | `SYNTHETIC SERIES` disclosure, backtest explorer text | â€” |
| `/lab/*` (instruments) | âœ“ | Removed self-referential `3D` in `data/lab.ts` description | `SURF-01`/`STRAT-01` codes (non-visible comments) | â€” |
| `/links` | âœ“ | Removed `INDEX / 10 â€” LINKS` | â€” | â€” |
| `/opportunities` | âœ“ | Removed `SECTION / 13 â€” OPPORTUNITIES`, `PATH / {code}` | `code` values non-visible (route keys) | â€” |
| `/opportunities/career` | âœ“ | Removed `PATH / 01 â€” EMPLOYMENT`, `{track.index}` big number | `01`â€“`04` study tracks | â€” |
| `/opportunities/collaborate` | âœ“ | Removed `PATH / 03 â€” RESEARCH COLLABORATION`, theme ordinals | `01`â€“`04` governance sequence | â€” |
| `/opportunities/freelance` | âœ“ | Removed `PATH / 02 â€” FREELANCE & CONTRACTS`, area ordinals | `01`â€“`04` starting-point sequence | â€” |
| `/opportunities/partnerships` | âœ“ | Removed `PATH / 04 â€” BUSINESS & PARTNERSHIPS`, `{p.code}` | `code` values non-visible | â€” |
| `/privacy` | âœ“ | â€” | `01`â€“`06` collection items (genuine sequence) | â€” |
| `/proof` | âœ“ | Removed `SECTION / 09 â€” PROOF`, `01â€“05` section labels | `BACKTEST`/`SIMULATION` figure labels, verified-entry disclosures | â€” |
| `/research` | âœ“ | Removed `DOMAIN / 02 â€” RESEARCH`, `3D DENSITY DISTRIBUTION`, illustrative sentence | Method spine (7 stages), `SYNTHETIC SERIES` | â€” |
| `/research/[research]` | âœ“ | Removed `GENERATIVE ARTIFACT`, `ILLUSTRATIVE â€” â€¦` caption | `DETERMINISTIC DIAGRAM â€¦ NO MEASUREMENT DATA` disclosure | â€” |
| `/services` | âœ“ | Removed `SECTION / 16 â€” SERVICES` | `illustrative` flag removed from data & schematics | â€” |
| `/services/[slug]` | âœ“ | Removed `illustrative={category.illustrative}`, `BUILD / {p.index}` | `BACKTEST`/`SELF-BENCHMARK` badges, verified dates | â€” |
| `/testimonials` | âœ“ | Removed `SECTION / 18 â€” TESTIMONIALS` | â€” | â€” |
| `/terms` | âœ“ | â€” | `01`â€“`0n` term items (genuine sequence) | â€” |
| `/work-with-me` | âœ“ | Removed `SECTION / 08 â€” WORK WITH ME`, area ordinals | `01`â€“`04` starting-point sequence | â€” |
| `/work`, `/works`, `/works/*` | âœ“ | Removed `01/02/03` category numbers, `01./02./03.` CTAs, `TIER {number}`, `number` field, `{project.index}` | Career timeline ordinals (genuine sequence) | â€” |

### Components (non-page) audited

| Component | Change |
|---|---|
| `components/work/category-doors.tsx` | Removed big `01/02/03` + `/` number prefixes |
| `components/work/category-catalogue.tsx` | Removed `TIER {category.number} â€”` caption |
| `components/work/category-showcase-list.tsx` | Removed big `{item.index}` number |
| `components/work/comprehensive-case-study.tsx` | Removed hero `{item.index}`, `02â€“12 /` section headings, `PROBLEM STATEMENT 0x`, `CHALLENGE 0x`, `CASE 0x`, `LAYER 0x` |
| `components/work/flagship-instrument.tsx` | `ILLUSTRATIVE â€”` â†’ disclosure-only note; comment wording |
| `components/work/tier-two-case-study.tsx` | Removed `BUILD RECORD / {index}`, `ILLUSTRATIVE` diagram caption |
| `components/work/project-overview.tsx` | Removed `BUILD / {index} â€”` |
| `components/case-study/case-study.tsx` | Removed `CASE STUDY / {index}` |
| `components/projects/project-world.tsx` | Removed `PROJECT WORLD / {index}` |
| `components/lab/market-timeline.tsx` | Removed `ILLUSTRATIVE` badge; kept `SYNTHETIC SERIES` / "not measured market data" |
| `components/research/research-archive.tsx` | Removed per-entry `ILLUSTRATIVE â€” â€¦` caption |
| `components/hub/visuals/personal-visual.tsx` | Removed `ILLUSTRATIVE â€” AUTONOMOUS AGENT TOPOLOGY` |
| `components/projects/tier-two-signatures.tsx` | Removed `note` prop + four `ILLUSTRATIVE â€” â€¦` Frame notes |
| `components/services/service-schematics.tsx` | Removed `IllustrativeTag` component + corner badge; comment wording |
| `components/home/entry-hero.tsx` | Removed `3D` from `SYSTEMS / 3D VOL-SURFACE` and `GRID: 3D PARAMETRIC` |
| `components/layout/footer.tsx` | Removed `{route.code} â€”` prefix from footer index links |

### Data files

| File | Change |
|---|---|
| `data/works.ts` | Removed `number` field from `CategoryMeta` and all three category entries |
| `data/services.ts` | Removed `illustrative` field from `ServiceCategoryMeta` and all entries |
| `data/lab.ts` | Removed `projected-3D wireframe` self-reference |
| `data/capabilities.ts` | Removed `real-time 3D risk manifolds` self-reference |

---

## Verification results

| Check | Result |
|---|---|
| `npm run lint` | âœ… Clean (0 errors, 0 warnings) |
| `npm run build` | âœ… Clean, 95 static/SSG routes generated |
| `scripts/qa/hub-check.ps1` | âœ… 56 / 56 PASS |
| `scripts/qa/world-check.ps1` | âœ… 88 / 88 PASS |
| `scripts/qa/link-check.ps1` | âœ… 4 / 4 PASS (all 26 seed routes + 71 internal destinations 200) |
| Rendered-page text grep (27 routes) | âœ… No `ILLUSTRATIVE`, no `NN â€” LABEL`, no `01 /` / `02 /` / `03 /`, no `PROJECTED 3D`, no `SCHEMATIC REPRESENTATION`, no `GENERATIVE ARTIFACT` |
| Accessibility snapshot (`/works`, `/research`, `/lab`) | âœ… Clean structure, no decorative numbers |

> Note: browser screenshots could not be captured because the Chromium instance has no visible desktop window in this execution context. Rendered output was verified via accessibility snapshots (element text) and direct HTTP fetch + text grep of the production build instead.

---

## Files modified (complete list)

```
app/about/page.tsx
app/articles/page.tsx
app/articles/[article]/page.tsx
app/capabilities/page.tsx
app/case-studies/page.tsx
app/contact/page.tsx
app/cv/page.tsx
app/how-i-work/page.tsx
app/intelligence/page.tsx
app/lab/page.tsx
app/links/page.tsx
app/opportunities/page.tsx
app/opportunities/career/page.tsx
app/opportunities/collaborate/page.tsx
app/opportunities/freelance/page.tsx
app/opportunities/partnerships/page.tsx
app/proof/page.tsx
app/research/page.tsx
app/research/[research]/page.tsx
app/services/page.tsx
app/services/[slug]/page.tsx
app/testimonials/page.tsx
app/work-with-me/page.tsx
app/works/page.tsx
app/works/products/page.tsx
app/works/projects/page.tsx
app/works/personal-builds/page.tsx
components/work/category-doors.tsx
components/work/category-catalogue.tsx
components/work/category-showcase-list.tsx
components/work/comprehensive-case-study.tsx
components/work/flagship-instrument.tsx
components/work/tier-two-case-study.tsx
components/work/project-overview.tsx
components/case-study/case-study.tsx
components/projects/project-world.tsx
components/lab/market-timeline.tsx
components/research/research-archive.tsx
components/hub/visuals/personal-visual.tsx
components/projects/tier-two-signatures.tsx
components/services/service-schematics.tsx
components/home/entry-hero.tsx
components/layout/footer.tsx
data/works.ts
data/services.ts
data/lab.ts
data/capabilities.ts
scripts/qa/hub-check.ps1
scripts/qa/world-check.ps1
```

---

## Next steps (optional)

- Re-enable browser screenshot inspection once a visible desktop window is available, to confirm the visual composition at desktop + mobile breakpoints.
- Deploy to Vercel and re-run QA against `https://cn2-identity-hub.vercel.app`.

