# Stage 3.7 — Art Direction and Content Notes

## Visual system

The implementation follows `Element/Project_Moodboard.png` and `Element/Project_CI.png`: Chromatic Archive / A Modular Record of Becoming. Global design tokens live in `src/styles/global.css` and use the approved CI palette: coral `#EF4355`, yellow `#F9D83F`, blue `#568CC9`, cyan `#7DD0DB`, off-white `#F9F9F9`, and charcoal `#202020`. The layout uses a responsive 12-column editorial grid, rectangular color fragments, restrained translucent overlaps, and visible focus styles. Color fragments are interface graphics and are explicitly labeled as unavailable original media; they are not presented as artwork.

At the initial Stage 3.7 audit, no Sukhumvit Set font files were found, so the site used a system fallback. Stage 3.8 located the collection in `Element/SukhumvitSet.ttc`, copied the original bytes to `public/fonts/SukhumvitSet.ttc`, and defined its six verified faces locally. The source collection remains untouched.

## Artwork source reconciliation

The existing Stage 3.4/3.6 inventory at `docs/stage-3.4-source-inventory.md` records the source review and mapping decisions. LadyBird (LBX1) retains its original Thai concept and caption as stored. New `translatedConcept` and `translatedCaption` fields provide English translations labeled **English translation** on the detail page; the source language is marked `th` and translations `en`. The English is a translation, not a second artist-authored original.

The original LadyBird web image remains unchanged at `public/media/artworks/Homo song.png`; there is no unverified audio attached. Other four records retain the already evidenced titles, status and year where present. No additional concept, media, technique, dimension, date, or relationship was inferred.

## Verification notes

- Astro production build generated all 9 routes.
- Browser preview inspected all 9 routes at CSS widths 375, 390, 768 and 1280 px; no horizontal overflow was measured.
- LadyBird original image loaded at 2552 × 4252 px and displayed proportionally; English translation and language tags were present.
- Keyboard Tab reached the visible skip link; computed focus outline was solid.
- Sampled text contrast ratios ranged from 3.33:1 for large blue display text to 15.48:1 for charcoal display text on off-white; other sampled body and link text exceeded 4.5:1.
- Browser console had no error or warning entries during the inspected LadyBird page.
- Reduced-motion preference was not emulated in the browser during this pass; the existing `prefers-reduced-motion: reduce` CSS rule remains in place. This behavior is not claimed as browser-verified.
