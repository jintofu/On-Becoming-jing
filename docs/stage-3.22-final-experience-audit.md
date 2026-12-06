# Stage 3.22 — Final Experience & Accessibility Audit

Audit date: 2026-12-05  
Project: ความเป็นจริง (Jing) | On Becoming (20s)

## Scope and method

The existing local Astro preview was inspected in a real browser at CSS viewport widths of 375, 390, 768, and 1280 px. All nine generated routes were opened directly. The audit used browser DOM measurements, computed styles, the accessibility tree, keyboard interaction, browser console logs, and a fresh production build. It did not alter artwork, editorial text, source files, configuration, or Git history.

## Results

| Check | Status | Evidence |
|---|---|---|
| Production build | PASS | `npm run build` completed successfully on Astro 7.4.14 and generated nine static routes. |
| Route coverage | PASS | `/`, `/explore/`, `/archive/`, `/about/`, and the five artwork detail routes were opened in the browser; each returned HTTP 200 from the local preview during route verification. |
| Responsive viewports | PASS | All nine routes were measured at 375, 390, 768, and 1280 CSS px (36 route/viewport checks). `window.innerWidth` matched each requested CSS viewport. |
| Horizontal overflow | PASS | Every route/viewport had `document.documentElement.scrollWidth` below `window.innerWidth` (15 px less, consistent with the browser's vertical scrollbar); no overflowing element was identified. |
| Font rendering | PASS | Computed body font stack was `"Jing Dual Sans", Thonburi, "Avenir Next", system-ui, sans-serif`. Latin LINE Seed font checks passed; Thai Kanit glyph checks passed where the inspected text included those glyphs. |
| Local artwork image loading | PASS | The LadyBird image on Explore/detail loaded with `complete=true` and a nonzero `naturalWidth`; the detail image had meaningful alternative text and scaled within the page. No broken image was observed. |
| Navigation and artwork details | PASS | All nine routes loaded with one main landmark and one H1 in the accessibility tree. The five artwork detail routes and their titles were present. |
| Keyboard navigation and focus | PASS | Tab reached the skip link first, then header navigation and page links. A visible 3 px focus outline was observed on keyboard-focused controls. Activating the skip link moved navigation to `#main-content`; subsequent Tab entered the main content. |
| Text contrast sample | PASS | Browser-computed contrast sampling found no failures for visible non-decorative text. Minimum sampled ratios: Home 5.45:1; Explore, Archive, About 3.33:1 (large text); incomplete artwork pages 5.03:1; other detail pages 5.03:1. Decorative separators/icons are `aria-hidden`. This is a scoped manual sample, not a full automated WCAG certification. |
| Browser console | PASS | Browser console returned no `error` or `warn` entries after route checks. |
| Full network request / failed-resource panel | NOT TESTED | The available browser control did not expose a request-failure/network panel. Successful local font and artwork image rendering was verified separately. |
| Reduced-motion enabled state | NOT TESTED | Browser reported `prefers-reduced-motion: reduce` as false and the available browser controls did not provide media emulation. The stylesheet contains a reduced-motion media rule, but its enabled behavior was not exercised in-browser. |
| Automated accessibility scan | NOT TESTED | No automated axe/WCAG scanner was run. |

## Route coverage

| Route | 375 | 390 | 768 | 1280 | Result |
|---|---:|---:|---:|---:|---|
| `/` | PASS | PASS | PASS | PASS | No overflow; title and navigation remained legible. |
| `/explore/` | PASS | PASS | PASS | PASS | Artwork listing and available image rendered. |
| `/archive/` | PASS | PASS | PASS | PASS | Timeline/list layout remained within viewport. |
| `/about/` | PASS | PASS | PASS | PASS | Text hierarchy and responsive layout remained within viewport. |
| `/artworks/in-my-solitude/` | PASS | PASS | PASS | PASS | Detail route loaded; no horizontal overflow. |
| `/artworks/ive-nothing-to-say-in-your-dialogue/` | PASS | PASS | PASS | PASS | Detail route loaded; no horizontal overflow. |
| `/artworks/ladybird-lbx1/` | PASS | PASS | PASS | PASS | Detail route and image loaded; image retained its natural aspect ratio. |
| `/artworks/short-story-and-long-behind/` | PASS | PASS | PASS | PASS | Detail route loaded; no horizontal overflow. |
| `/artworks/walking-image/` | PASS | PASS | PASS | PASS | Detail route loaded; no horizontal overflow. |

## Issues and changes

No evidence-backed defect requiring a source change was found in the checks completed. No source, artwork, configuration, dependency, or Git history changes were made. This audit report is the only file created for Stage 3.22.

## Git status and safety

- Branch: `feat/exhibition-foundation`.
- HEAD: `ab9bbfd38dec9e5ebc4c748bb826d97f0c390366`.
- Existing `public-release` ref observed at `04d380f4246847ef4d76190bb746ee8811d8ad0f`; it was not modified.
- Existing modified and untracked project files were present before this audit and were preserved.
- `git diff --check`: PASS before report creation; rerun after creating this report.
- No stage, commit, push, merge, branch change, or deployment was performed.
- `Element/SukhumvitSet.ttc` was not included in any changes.

## Deployment readiness

The tested routes, responsive widths, observed font/image rendering, keyboard focus, sampled text contrast, build, and console checks passed. This audit is **conditionally ready** for deployment review: the reduced-motion enabled state and complete network failure inspection remain untested, and no automated accessibility scan was performed. Resolve or explicitly accept these verification gaps before treating the accessibility/network audit as fully complete.
