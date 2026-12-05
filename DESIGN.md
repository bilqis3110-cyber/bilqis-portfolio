# DESIGN.md — The Bilqis Review

## Discovery

- **Artifact:** portfolio / brand site for a student speaker and leader, with a
  real CMS behind it.
- **Audience:** teachers, competition and scholarship reviewers, peers,
  event organizers. They scan for credibility and personality in under a
  minute.
- **Primary outcome:** think "this person is articulate, responsible, and
  worth inviting" — then open Karya or Kontak.
- **Adjectives:** editorial, warm, precise, brave, archival.
- **References:** printed arts-and-culture quarterlies, scout field
  journals, risograph poster ephemera, 1970s Indonesian school magazines.
  Transposed, not cloned.

## Aesthetic commitment

A single-issue magazine about one person. Paper, ink, hairlines, folios,
plate numbers, running heads, drop caps, pull quotes. The page should
feel printed and handled, not rendered. The signature move is the
**rotating archival seal + plate-number system**: every image and section
is catalogued like an archive, while the seal stamps the issue as
"Bilqis — Ed. 01/2026".

Anti-goal: startup landing page with cards, gradients, and glass. Also
anti-goal: nostalgia pastiche with sepia filters on everything. The
archive is clean, legible, and contemporary.

## Typography

- Display: **Fraunces** (variable, soft/wonk axis available). Tight
  leading, large optical sizes.
- Body: **Newsreader**, 18px base, 1.65 leading.
- Labels: **DM Mono**, 10–12px, uppercase, 0.18em tracking.
- Scale: fluid clamps, ~1.33 ratio at body sizes, dramatic jumps for
  display (hero up to 12.5rem). No fourth family.

## Color

| Token | Value | Role |
| --- | --- | --- |
| paper | `#F2E9DA` | page |
| paper-deep | `#E8DCC7` | quiet bands, hover fills |
| paper-light | `#F8F1E6` | plates, inputs on paper |
| ink | `#231A13` | text, rules, stamped buttons |
| cocoa | `#4B3627` | secondary text |
| caramel | `#A66B3D` | warm accent, seal |
| oxblood | `#7B2D2A` | emphasis, active, drop caps |
| olive | `#6D6A4B` | tertiary labels, availability |
| sand | `#D9C8AC` | image backdrops |

Distribution ~70% paper / 20% ink / 10% oxblood + caramel. Color is never
the only signal.

## Tokens

- Spacing base 4px; section rhythm `clamp(5rem, 10vw, 10rem)`.
- Radius: 0 everywhere except arch plates (`50% ... / 34% ...`). No pills,
  no 16px cards.
- Shadow: none. Depth comes from hairline rules, plate borders, overlap,
  and paper tone.
- Motion tokens: `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`;
  durations 0.35s UI, 0.7–1.2s editorial reveals.
- Texture: one fixed SVG grain overlay at 16% multiply; no vignette on
  content.

## Craft decisions

- **Layout:** 12-column editorial grid; asymmetric spreads; section
  numbers; running heads; deliberate white space. Mobile is a single
  column with folio labels, not a shrunken desktop.
- **Components:** buttons are stamped rectangles with mono labels and
  arrows; inputs are underlined fields on paper; admin uses boxed fields
  for clarity. Every interactive element has hover, focus, active,
  disabled, pending, error, empty states.
- **Motion:** Lenis smooth scroll; GSAP reveals, clip-path plates,
  pinned horizontal gallery on desktop, timeline draw, page curtain.
  Motion communicates sequence and physical page-turning; it never hides
  content. Reduced motion removes pins, parallax, and transforms.
- **Icons:** inline 1.25px stroke, square caps, one 20px grid.
- **Imagery:** generated risograph/collage archive plates with no text;
  never stock people or fake event photography. Real uploads replace
  them.
- **Accessibility:** WCAG 2.2 AA, visible focus, keyboard lightbox/menu,
  24px targets, reduced motion.
- **Dark mode:** out of scope; the paper is the brand.

## Slop audit

- No gradient text, glass, purple, floating orbs, bento feature grid, or
  generic three-card marketing row.
- Cream/brown is the client's explicit direction, not a default; the
  structure is magazine-specific (masthead, folios, plates, rules), so
  the bare layout does not read as a SaaS template.
- Signature moves present: rotating seal, plate numbers, editorial
  spreads, page curtain.
- Visual QA completed at 390, 768, and 1440 px; reduced-motion and
  keyboard paths checked; hero intro and page curtain tuned for first
  paint.
