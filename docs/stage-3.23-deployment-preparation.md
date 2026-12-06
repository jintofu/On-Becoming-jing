# Stage 3.23 — Deployment Preparation & Hosting Setup

Audit date: 2026-12-05  
Project: ความเป็นจริง (Jing) | On Becoming (20s)  
Scope: read-only checks and this report only. No Cloudflare account, Git remote, branch, source, configuration, dependency, or history was changed.

## Executive summary

The project builds as a static Astro site, and the generated routes and assets respond successfully from the local preview. Cloudflare Pages build settings for this repository are `npm run build` and `dist`; a Cloudflare adapter or Wrangler configuration is not required for the current static output. No deployment was performed.

Deployment preparation is **conditional**. The execution Node version differs from `.nvmrc`, and the shared layout currently includes an external Figma HTML-to-design capture script on every page. These issues need resolution or explicit acceptance before public deployment. The reduced-motion enabled state and browser Network panel could not be exercised with the available browser controls.

## 1. Git and release history

| Check | Status | Evidence |
|---|---|---|
| Current branch | PASS | `feat/exhibition-foundation` |
| HEAD | PASS | `ab9bbfd38dec9e5ebc4c748bb826d97f0c390366` |
| Origin remote | PASS | `https://github.com/jintofu/On-Becoming-jing.git` (fetch and push URLs; no remote operation performed) |
| Local `public-release` | PASS | Ref remains `04d380f4246847ef4d76190bb746ee8811d8ad0f`, commit `docs: clarify noreply audit evidence`. It was not changed. |
| Working tree | REVIEW | Existing modifications and untracked project files remain. This report is newly untracked. No existing changes were discarded. |
| Git history safety | PASS | No branch switch, reset, rewrite, stage, commit, push, merge, or deploy occurred. |
| `git diff --check` | PASS | Clean at the start and after report creation. |

The deployment source state should be reviewed and explicitly staged/committed through the separately approved release process before connecting a production branch. This stage did not alter either existing release history or working branch.

## 2. Production build and output

| Check | Status | Evidence |
|---|---|---|
| `npm run build` | PASS | Astro 7.4.14 completed successfully; output mode `static`; output directory `dist/`; 9 page routes generated. |
| Output inventory | PASS | `dist/` contains the nine route HTML files, bundled CSS, local Kanit/LINE Seed font files and notices, and the LadyBird artwork media. |
| Route HTTP responses | PASS | Local Astro preview returned HTTP 200 for `/`, `/explore/`, `/archive/`, `/about/`, and all five `/artworks/.../` routes. |
| Output asset HTTP responses | PASS | Node HTTP HEAD checks against the local preview checked all 19 non-HTML files in `dist/` (28 total checks including nine routes); no failed status was returned. |
| Restricted Sukhumvit file in output | PASS | Search of `dist/` found no `SukhumvitSet` reference; the source file was not copied or modified. |
| Production domain / Cloudflare preview | NOT TESTED | No Cloudflare project is connected and no public preview or production URL was created. |

### Runtime

| Check | Status | Evidence |
|---|---|---|
| Project Node pin | PASS | `.nvmrc` contains `26.13.1`. |
| Current execution runtime | FAIL | This execution used Node `v25.8.2` and npm `11.11.1`; Node does not match `.nvmrc`. The build passed under the current runtime, but that does not verify the pinned version. |
| Cloudflare runtime selection | PASS (configuration capability) | Cloudflare Pages documents `.nvmrc` and `NODE_VERSION` as supported ways to select Node. The configured file should select 26.13.1 during Pages builds; this was not tested on Cloudflare itself. |

**Action:** align local/Codex execution with Node 26.13.1 and repeat the build before release. For Cloudflare, retain the root `.nvmrc` or explicitly set `NODE_VERSION=26.13.1` in Pages build settings; verify the selected version in the first build log.

## 3. Browser, network, and accessibility checks

| Check | Status | Evidence |
|---|---|---|
| Browser preview loaded | PASS | Local preview opened at `http://localhost:4321/`; title, navigation, home content, and five artwork links were present. |
| Browser console | PASS | Available browser console API reported no error or warning entries on the inspected home route. Stage 3.22 separately recorded an empty error/warning log after all nine route checks. |
| Browser Network panel | NOT TESTED | The in-app browser exposed no Network panel/request-failure API. The local preview's route and output-file HTTP checks passed as a fallback, but do not substitute for a browser request waterfall. |
| Reduced motion, normal preference | PASS | Browser reported `prefers-reduced-motion: reduce` as false. The site stylesheet includes a `prefers-reduced-motion: reduce` rule. |
| Reduced motion, enabled preference | NOT TESTED | Available browser controls provide viewport override but no media-feature emulation. CSS presence alone does not prove the enabled state at runtime. |
| Additional automated accessibility scanner | NOT TESTED | No axe or equivalent scanner was present; none was installed because a new dependency requires prior approval. |
| Earlier responsive and manual accessibility evidence | PASS (Stage 3.22) | Stage 3.22 records all nine routes at 375/390/768/1280 CSS px, no horizontal overflow, keyboard skip/focus behavior, and a scoped contrast sample. Those results were not repeated in this stage. |

## 4. Astro and Cloudflare Pages configuration

Current `astro.config.mjs` is `defineConfig({})`, and Astro reports `output: "static"`. The project does not use on-demand rendering or a Cloudflare runtime adapter. That is suitable for the existing static export: Cloudflare Pages' current Astro preset lists build command `npm run build` and build directory `dist`.

| Setting | Recommendation | Status |
|---|---|---|
| Framework preset | Astro | Ready to enter in Pages settings |
| Build command | `npm run build` | Verified locally |
| Build output directory | `dist` | Verified locally |
| Root directory | Repository root | Appropriate for this single-app repository |
| Node.js version | 26.13.1 via `.nvmrc` or Pages `NODE_VERSION` | File is present; hosted selection not yet verified |
| Cloudflare adapter | Do not add for current static-only site | Not needed by current implementation |
| Wrangler config / Pages Functions | None created | No current server, binding, or Pages Function requirement was found |
| Secrets / environment variables | None required by current source/build | No `.env`/secret-like filenames or tracked secret-like paths were found; no secret values were printed |

Cloudflare's current Pages Astro guide directs new Astro projects to its Workers guide and directs existing Pages projects to the Pages framework preset/migration material. The requested Pages static build settings remain listed in the current Pages framework preset documentation. Confirm the intended platform (Pages versus Workers) in the next deployment approval step; do not add a Worker adapter/configuration unless the hosting target changes.

### Configuration decision

No deployment configuration file was added. A dashboard-configured Git integration needs only the build command, output directory, and runtime pin; adding `wrangler.jsonc`, an adapter, or a deployment workflow would expand the runtime/tooling without a demonstrated need.

## 5. Assets, fonts, README, and LICENSE

| Check | Status | Evidence |
|---|---|---|
| Local font files in build | PASS | `dist/fonts/` contains the configured LINE Seed WOFF2 weights and Kanit TTF weights. |
| Kanit license notice | PASS | `public/fonts/OFL-Kanit.txt` identifies Kanit Project Authors and SIL OFL 1.1; copied into build output. |
| LINE Seed license and attribution | PASS | Supplied `LINE-Seed-NOTICE.txt` identifies © LY Corporation, SIL OFL 1.1, the official licensing source, and attribution; the notice and OFL text are in `dist/fonts/`. Official LINE Seed licensing says fonts are released under SIL OFL 1.1, may be used personally or commercially, and attribution is strongly recommended for commercial use. |
| Root project license | PASS | Root `LICENSE` states no project license / all rights reserved and distinguishes third-party assets; it does not grant MIT or other open-source rights. |
| README deployment guidance | REVIEW | README accurately lists Astro, local build commands, output `dist`, and no connected Pages deployment. It will need a Pages-specific build/deployment section after the owner confirms platform and release flow. |
| Artwork asset paths | PASS | Build output includes the referenced LadyBird media; all 19 generated non-HTML files returned successful local preview HEAD responses. |
| `Element/SukhumvitSet.ttc` | PASS | Not found in `dist/`; no inclusion or deletion occurred. |
| External third-party script | REVIEW | `src/layouts/SiteLayout.astro:36` loads `https://mcp.figma.com/mcp/html-to-design/capture.js` on every page. This appears to be a Figma capture integration and is not needed to render static pages. Its production purpose, privacy implications, and whether it should be conditionally removed need owner approval before changing source. |

## 6. Security and repository hygiene

| Check | Status | Evidence |
|---|---|---|
| `.gitignore` build/dependency coverage | PASS | Ignores `node_modules/`, `dist/`, `.astro/`, `.DS_Store`, `.env`, and `.env.*`. |
| Credential-like filenames | PASS (filename check) | No `.env`, `.env.*`, credential, private-key, or secret-named files found outside `.git`, `node_modules`, and `dist`. |
| Tracked secret-like paths | PASS (path check) | `git ls-files` found no paths matching environment/credential/private-key/secret filename patterns. This was not a full content-based secret scan. |
| Build output ignored by Git | PASS | `git check-ignore` confirmed `dist`, `.astro`, `node_modules`, and `.DS_Store` are ignored. |
| Public repository/history scan | NOT TESTED | This stage did not inspect the remote repository or repeat a full Git-history secret scan. No remote calls were made. |

## 7. Deployment checklist

| Item | Status | Evidence / next action |
|---|---|---|
| Static build and 9 route outputs | PASS | Local build succeeds; routes return 200. |
| Pages command and output settings | PASS | `npm run build` / `dist`, matching Cloudflare Pages Astro preset. |
| Runtime pinned in repository | PASS | `.nvmrc` is 26.13.1. |
| Local build on pinned runtime | FAIL | Current Node is 25.8.2; switch to 26.13.1 and rerun. |
| No secret-like filenames/path leaks found | PASS (limited check) | Filename and tracked path scan only; content/history scan remains outstanding. |
| Font licensing and attribution artifacts | PASS | Local notices and official LINE licensing evidence are present. |
| Restricted font absent from output | PASS | `SukhumvitSet` absent from `dist`. |
| Browser Network waterfall | NOT TESTED | Obtain browser network tooling or inspect the first Pages preview. |
| Reduced-motion enabled runtime | NOT TESTED | Use a browser/test tool that can emulate the preference before final accessibility sign-off. |
| Full automated accessibility scan | NOT TESTED | Run an approved existing scanner or obtain approval before adding a dependency. |
| Figma capture script production decision | REVIEW | Owner decision before source changes/public deployment. |
| Cloudflare Pages account/project/branch settings | NOT TESTED | No account login or project setup performed. |
| Public deployment | NOT TESTED | Explicitly not performed in Stage 3.23. |

## 8. Recommended next steps and approval gate

1. Align the local/Codex runtime to Node 26.13.1, then rerun `npm run build` and route checks.
2. Decide whether `mcp.figma.com/mcp/html-to-design/capture.js` is intended on the public visitor site. If not, approve a narrowly scoped source change to remove or gate it, followed by rebuild and browser checks.
3. Confirm Cloudflare Pages as the intended target despite current Cloudflare guidance directing new Astro deployments toward Workers. If confirmed, configure dashboard values: Astro preset, repository root, `npm run build`, `dist`, Node 26.13.1. No API key or token belongs in source control.
4. Before connecting/deploying, complete a content-based secret/history review and verify reduced-motion enabled state, browser request failures, and automated accessibility checks using approved tools.
5. Obtain separate owner approval for connecting the Git repository to Cloudflare and for the first preview/production deployment. Neither action is authorized or performed here.

## References

- [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) — Astro preset: `npm run build`, `dist`.
- [Cloudflare Pages build image](https://developers.cloudflare.com/pages/configuration/build-image/) — Node selection through `.nvmrc` or `NODE_VERSION`.
- [Cloudflare Pages Astro guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/) — current guidance for Astro on Pages.
- [Astro Cloudflare deployment guide](https://docs.astro.build/en/guides/deploy/cloudflare/) — current Cloudflare recommendation and runtime distinctions.
- [LINE Seed official licensing page](https://seed.line.me/index_th.html) — SIL OFL 1.1 and attribution guidance.
