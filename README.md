# ความเป็นจริง | On Becoming Jing

**AN ONLINE PERSONAL EXHIBITION · IN MY 20s LIFE · 2026**  
*Archive of Becoming.*  
Creator: Thanabordee kangbunreung

An evolving archive documenting the artist's works, experiences, interests, experiments, and reflections throughout their twenties.

## 1. Project Overview

This project presents a personal exhibition and digital archive. It is intended to hold work and lived experience as an evolving record, rather than only a portfolio of finished works.

## 2. Exhibition Concept

**Thai title:** ความเป็นจริง<br>
**English title:** On Becoming Jing<br>
**Descriptor:** AN ONLINE PERSONAL EXHIBITION · IN MY 20s LIFE · 2026<br>
**Year:** 2026<br>
**Signature:** Archive of Becoming.
**Creator:** Thanabordee kangbunreung

The exhibition begins from the artist's stated perspective: “I am not a finished work. I am a collection of everything I've made, experienced, and become.” Artwork records retain available original descriptions and confirmed metadata; unavailable information is identified as unrecorded.

## 3. Curatorial Framework

The project considers four dimensions:

1. **Archive of Moments** — Time & Memory
2. **Fragments of Identity** — Self & Identity
3. **The Process of Becoming** — Growth & Transformation
4. **Reality & Reflection** — Truth & Reflection

The archive does not assign relationships or themes to individual works where the source material does not establish them. Artist-authored content is distinguished from curatorial context.

## 4. Artwork Collection

The current collection contains five records:

- **LadyBird (LBX1)** — 2020
- **Short Story and Long Behind** — 2023
- **I've Nothing to Say in Your Dialogue** — 2021
- **In My Solitude** — 2022
- **Walking Image** — 2019

Only the years shown above are confirmed in the current project records. Medium, dimensions, descriptions, and media are shown only where source material provides them.

## 5. Technology Stack

- Astro 7.4.14, configured for static output
- Node.js version from `.nvmrc` (26.13.1)
- npm
- Astro Content Collections with Markdown artwork records
- HTML, CSS, and TypeScript

## 6. Project Structure

```text
Element/                 Original project and design reference files
docs/                    Project checkpoints and audit documentation
public/fonts/            Local web fonts and font license notices
public/media/artworks/   Artwork media used by the site
src/components/          Shared Astro components
src/content/artworks/    Artwork records
src/layouts/             Shared page layout
src/pages/               Home, Explore, Archive, About, and artwork routes
src/styles/              Global styles and typography
```

`Element/SukhumvitSet.ttc` is not part of the published files. Font source files and web assets are subject to their included third-party license notices.

## 7. Local Development

Use Node.js 26.13.1 from `.nvmrc`, then install the project dependencies and start Astro's development server:

```sh
npm install
npm run dev
```

Astro prints the local development URL in the terminal.

## 8. Build and Deployment

Build the static site and preview the build locally:

```sh
npm run build
npm run preview
```

The build output is written to `dist/`. For Cloudflare Pages, use the Astro framework preset, repository root, build command `npm run build`, output directory `dist`, and Node.js 26.13.1 (selected from `.nvmrc` or `NODE_VERSION`). The site is static and does not require a Cloudflare adapter or Wrangler configuration. Connect the repository and deploy only after owner approval; no deployment is performed by local build commands.

## 9. Typography Credits

- **Kanit** by the Kanit Project Authors / Cadson Demak — SIL Open Font License 1.1. See [`public/fonts/OFL-Kanit.txt`](public/fonts/OFL-Kanit.txt).
- **LINE Seed Sans TH** by LY Corporation — SIL Open Font License 1.1. See [`public/fonts/OFL-1.1.txt`](public/fonts/OFL-1.1.txt) and [`public/fonts/LINE-Seed-NOTICE.txt`](public/fonts/LINE-Seed-NOTICE.txt). LINE recommends attribution for commercial use; see the [official LINE Seed licensing page](https://seed.line.me/index_th.html).

## 10. License and Copyright

No open-source license is granted for project-authored source code, artwork, artist-authored text, design materials, or documentation. All rights are reserved by their respective rights holders. Public visibility on GitHub does not grant general permission to reuse, modify, redistribute, or create derivative works. Third-party fonts and software remain governed by their own license notices. See the root [`LICENSE`](LICENSE) notice.
