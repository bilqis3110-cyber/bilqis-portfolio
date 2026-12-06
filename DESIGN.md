# DESIGN.md — Bilqis Keysa Abiyana

**Direction:** cinematic editorial portfolio — deep burgundy, warm cream,
high-contrast Bodoni, soft rose accents, fashion-magazine composition.
This replaces the earlier "vintage paper" direction.

## Discovery

- **Artifact:** fullstack personal portfolio for a student leader, speaker,
  and performer, with a real Supabase CMS.
- **Audience:** teachers, competition/scholarship reviewers, event
  organizers, peers. They should feel personality and credibility within
  one screen.
- **Primary outcome:** "this person is worth inviting" → Selected Work or
  Contact.
- **Client reference:** a dark burgundy creative-director portfolio with a
  giant serif masthead, portrait, cream services card, selected work,
  stats, process, and a script-accented contact CTA. Transposed with
  Bilqis's real identity and facts.

## Aesthetic commitment

A fashion issue about one student. The page opens like a cover: a giant
"PORTFOLIO" masthead, an illustrated/uploaded portrait layered over it,
the name and role at left, disciplines at right, and an availability
stamp. The signature move is the **masthead + portrait + cream service
card** sequence — editorial scale, warm paper against near-black wine, and
a single script accent.

No fake agency claims, no invented client logos, no stock model photo.
The portrait is Bilqis's upload or an original line-art illustration.

## Typography

- Display: **Bodoni Moda** — high-contrast Didot-like serif. Used for the
  masthead, names, section titles, and work titles.
- Body/UI: **Manrope** — quiet geometric sans for labels, navigation,
  body copy, and admin forms.
- Accent: **Pinyon Script** — used only for one script line at a time
  ("Stories that move people.", "Beautiful", the footer signature).
- Labels: Manrope uppercase, 8–10px, 0.18–0.22em tracking.

## Color

| Token | Value | Role |
| --- | --- | --- |
| wine-deep | `#1A0508` | page background, darkest layer |
| wine | `#3B0A12` | section ground |
| wine-light | `#5A0F1B` | gradients, hover |
| cream | `#F3E7D3` | primary type, light buttons |
| cream-soft | `#E7D3B8` | soft cards, borders |
| cream-bright | `#FBF3E5` | admin cards, inputs |
| rose | `#C98B8B` | script, emphasis, availability accents |
| ink | `#1A0508` | admin text |
| cocoa | `#6B4A44` | secondary admin text |

Distribution ~65% wine/deep, 25% cream, 10% rose. Hairlines use cream at
10–20%. No pure black, no neon, no purple.

## Layout and craft

- Full-bleed hero with a 16.5vw masthead (15.5vw on mobile, 18vw on
  desktop), portrait overlapping the masthead, name/role at left,
  disciplines at right. Tablet (768–1023) switches to a two-column
  text/portrait spread with the disciplines in a horizontal band; the full
  three-column cover only activates at 1024.
- A cream "What I Do" card overlaps the hero bottom with four services and
  original dark line-art tiles.
- Selected Work: dark cards, outlined plate numbers, cream titles; the
  archive uses the same language. At ≥1280 the rail pins and tracks
  horizontally; below that it stays a snap-scroll rail that can also be
  dragged with a mouse. On phones the rail is full-width and swipeable.
- Stats: four real archive counts in a wine band, big Bodoni numerals that
  count up once on entry.
- Process: five steps on a hairline that draws with scroll; circular line
  icons pop in. On phones the steps become a horizontal snap rail of cards
  instead of a tall vertical list.
- Contact: a wine card with cream type, small portrait, availability
  badge, and a script "Beautiful".
- Subpages repeat the same masthead/spread language; About uses a cream
  skills card for readability; Gallery frames plates in cream-haired
  borders; Contact puts the form on a cream card.
- Admin: cream paper, wine sidebar, same type system. Labels inside
  `.admin-main` switch to wine for contrast.
- Radius: 10–12px only on major cards; buttons and fields stay nearly
  square.
- Shadows: one soft, large shadow under the cream service card. No glow.

## Motion

- "4D editorial" system: pointer-reactive depth, scroll-scrubbed movement,
  and one continuous sense of space rather than disconnected fades.
- Hero: masthead clip + rotateX reveal, portrait lift with mask/scale,
  name and meta stagger, floating ambient particle canvas behind the type,
  word and portrait parallax, and a subtle pointer tilt on the portrait.
- Page curtain on client navigation only; first paint never curtains. The
  content transform is cleared after entry so fixed overlays (lightbox,
  mobile menu) stay viewport-bound.
- Section reveals use short 3D settlings (rotateX/rotateY + y), while
  cards get a max-7° pointer tilt; only fine pointers and no-reduced-motion
  environments enable it.
- Selected Work pins at xl and scrubs a horizontal rail with a slight
  rotateY drift; a snap rail remains below xl and in reduced motion.
- Menus and the gallery lightbox lock both body overflow and the Lenis
  instance, so the page never drifts behind an overlay; the mobile menu
  also closes itself when the viewport crosses into the desktop nav.
- Form errors keep the visitor's input, move focus to the first invalid
  field (or the error banner), and scroll the message into view.
- Stats count up; the process hairline draws; the left scroll-progress rail
  tracks the page.
- Hero and curtain both ship a 2.4–2.6s safety timeout that forces content
  visible if a background tab throttles rAF, so nothing can stay blank.
- Script accents drift in once, never loop.
- Reduced motion disables transforms, pins, Lenis, tilts, the particle
  canvas, and the curtain.
- The custom cursor appears only over labelled targets and uses a cream
  disc with wine text.

## Content rules

- Use Bilqis's real facts: SMAN 1 Gunungsindur 2024–2027, Ketua Pramuka
  2025/2026, MC, monolog, puisi, LDKS, ketua kelas, laporan
  pertanggungjawaban.
- Stats are archive counts, never invented "60+ clients / 15 awards".
- Services come from the editable skills list; process copy is design copy.
- Gallery plates are original illustrations until real photos are uploaded.
- All narrative copy is editable from `/admin/profil`.

## Slop audit

- No purple gradients, glassmorphism, floating orbs, generic feature cards,
  or stock people-pointing-at-laptops.
- Dark burgundy is the client's explicit reference, not a default; the
  masthead/portrait/cream-card structure is specific to the brief.
- Signature moves present: giant PORTFOLIO masthead, line-art portrait,
  cream services card, script accents, plate numbers, availability stamp.
- QA: desktop 1440, mobile 390, reduced motion, admin login/dashboard/
  profile, public pages, lightbox, contact form. Build and 22 unit tests
  pass.
