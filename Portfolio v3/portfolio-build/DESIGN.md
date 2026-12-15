# DESIGN.md — Prashant Bairagi

**Direction: High-vis technical journal.**
A service engineer's field manual: near-black "machine" sections where the work runs,
warm paper sections where it is documented, and safety yellow used like marker tape —
to point at the one thing that matters on each screen. Not a SaaS landing page. Not a
dark AI portfolio. Not beige editorial cosplay. A working document.

## Palette — 60 / 30 / 10, enforced globally

| Role | Token | Hex | Share |
|---|---|---|---|
| Canvas (machine) | `--surface` / `bg-canvas` | `#08090B` | 60% |
| Paper (documentation) | `--surface` / `bg-paper` | `#F5F3EF` | 30% |
| Signal (marker) | `--flag` / `bg-flag` | `#EFC900` | 10% |

Rules:

- **Never hardcode a hex value in a component.** Use the semantic utilities below.
- Yellow is a *marker*, not a mood: primary actions, active state, status, one annotation,
  one full-bleed quote band. Never large decorative fills, never gradients, never glow.
- On paper, yellow text is forbidden (`--flag-text` is the dark ochre alternative for
  small labels). Yellow as a fill with near-black text is always allowed.
- On canvas, body copy is `text-fg`; secondary copy is `text-muted`. Both pass AA.
- No purple, indigo, coral, cyan, orange, green. Status green is replaced by `--flag`
  for "live", and `--danger` only for form errors.

### Global theme system (already implemented in `app/globals.css`)

Sections opt into a surface with a class, which rebinds local theme variables:

```tsx
<section className="surface-canvas ...">   {/* near-black */}
<section className="surface-paper ...">    {/* warm paper */}
```

Available semantic utilities everywhere:

- Surfaces: `bg-surface`, `bg-panel`, `bg-raised`, `bg-flag`
- Text: `text-fg`, `text-muted`, `text-flag`, `text-flag-text`, `text-flag-ink`, `text-danger`
- Borders: `border-line`, `border-line-strong`, `border-flag`
- Fonts: `font-display` (Archivo), `font-sans` (Hanken Grotesk), `font-mono` (IBM Plex Mono),
  `font-devanagari` (Noto Serif Devanagari — use only for the Sanskrit line)
- Helpers: `.shell` (max width + responsive gutter), `.label` (mono uppercase micro-label),
  `.display` (Archivo display), `.underline-flag` (2px yellow underline), `.tabular`

Surface map — do not swap:

| Section | Surface |
|---|---|
| Nav overlay | canvas |
| Hero | canvas |
| TechStrip | **paper** |
| Projects | canvas |
| Skills | **paper** |
| About | canvas |
| Certifications | **paper** |
| Contact | canvas |
| Footer | canvas |

## Type

Two roles, borrowed from Samsung's system: a sharp display face and a neutral text
face. The contrast in shape does the work; colour and decoration do not.

- Display: **Archivo** 600/700. Sentence case, tight
  leading (`0.98–1.05`) and size-aware tracking: `-0.035em` at hero scale,
  `-0.03em` for section headings, `-0.025em` for small headings. No italic, no
  gradient text, no letter-spaced all-caps display.
- Text: **Hanken Grotesk** 400/500/600. 15–17px, leading `1.65–1.75`, measure
  ≤ 68ch, left aligned. Never set paragraphs in the display face.
- Data: **IBM Plex Mono** 400/500 for labels, metrics, versions, identifiers,
  timestamps. Mono is a data signal, not a costume. Never set body paragraphs in mono.
- Micro-labels: 10–11px, uppercase, `tracking-[0.12em]–[0.16em]`, `text-muted`.
- Type does layout work: section headings are sized per section and carry the
  asymmetry; use `ch` measures and unequal grid spans instead of boxes. Keep the
  hero headline/subhead/body hierarchy intact; tune optics, not placement.
- Weight discipline: 700 is the heaviest display weight. No faux-bold, no
  800-weight body copy.

## Layout

- `.shell` = max 1240px, 20px mobile / 32px desktop gutters. Use it everywhere.
- Section rhythm varies: hero full viewport; TechStrip compact (`py-10 sm:py-12`);
  Projects generous (`py-28 sm:py-36`); Skills tighter (`py-20 sm:py-24`); About
  opens with `pt-28 sm:pt-32`; Certifications tight (`py-20 sm:py-24`); Contact
  keeps its full closing weight; footer is a single rail. Never `py-28` on every
  section.
- Asymmetry is mandatory: use 12-column grids with unequal spans (7/5, 8/4, 5/7).
  At least two sections must have a dominant element that is clearly larger.
- Radius scale: inputs 2px, panels 6px, images 4px. Pills only for status tags.
  No `rounded-2xl`, no `rounded-3xl`, no large pill CTAs.
- Hairlines do the work. Borders 1px `border-line`; one heavier rule where hierarchy
  demands it. No shadows except the console's single functional upward shadow
  `shadow-[0_-20px_60px_rgba(0,0,0,0.45)]`. No glow, no glass, no backdrop blur.
- Backgrounds are flat. No blobs, no grid overlays, no grain layers, no vignettes.
  One exception: the hero's single `.hero-aura` radial light. Nothing else glows.

## Components

- **Hero**: centred magazine masthead. Mono meta rail, one display statement headline,
  then the portrait as the dominant element: a `bg-flag` disc behind the cutout,
  bottom-flush with the rail on desktop. Above `lg` the figure divides two
  annotations at the lower corners: left = bio + socials, right = primary CTA,
  résumé, updated. Below `lg`, those annotations stack beneath the portrait with
  the primary action first.
  The live API console is a compact bottom rail (`Live API` / `Schema` / `Send`)
  that expands upward, styled like a service terminal (no traffic-light dots).
  Preserve tabs, JSON highlight, schema image, loading/error/success states, and
  Escape-to-close with focus return. The Live API tab carries the request trace:
  six SVG nodes (device → modem → DNS → AWS VPC → Nginx → Spring Boot), a dilated
  packet on a hairline path, and the real round-trip latency. It is the one
  authored motion moment; it runs only while a request is in flight and respects
  reduced motion. The disc sits behind the subject, never over the face.
- **TechStrip**: a specimen shelf, not 8 identical cards. Single horizontal manifest
  with hairline dividers on paper; numbers `01–08`; official SVG marks at 24px;
  name in sans, category in mono. Hover = yellow underline, nothing moves.
- **Projects**: case files. Oversized index number (`01`), 8/4 split, title in display,
  image as a small evidence plate, metrics as a ledger with dotted leaders and
  provenance, architecture as a labeled vertical rail with numbered hops.
  Yellow reserved for live status + the one primary secondary action.
- **Skills**: paper manifest. Left column = large display statement + index of four
  groups; right = groups separated by rules, chips as text with hairline boxes.
  No icon tiles above headings, no four-colour accents. One inline icon max per group.
- **About**: dark editorial spread. Hanken narrative, definition-list facts, and one
  full-bleed **yellow sukti slip** with Devanagari in `font-devanagari` and the
  translation in mono/body. This is the 10% moment; do not add another yellow block.
- **Certifications**: a paper ledger, not 3×2 identical cards. Rows with small
  thumbnail, title, issuer, year, and a clear "View" affordance. Keyboard accessible,
  native dialog lightbox already implemented — keep semantics and focus restore.
  On mobile, rows stack without losing the ledger feel.
- **Contact**: dark correspondence desk. Left = large display invitation, email and
  local-time facts. Right = form with underlined fields (no boxed inputs), yellow
  submit, visible labels, real error/success states. Keep current validation,
  honeypot, aria wiring, and API call. No glass panel, no gradient.
- **Nav**: thin document header. Wordmark in sans/mono, links in sans 13–14px with
  a yellow active marker, availability chip, resume action. On scroll: solid canvas
  + hairline. Mobile drawer solid canvas, focus-safe (`inert` when closed).
- **Footer**: one hairline, a large serif sign-off, real links only, back-to-top.

## Copy

- Keep the strongest existing lines: the Friday-night headline, "Not tutorials. Not
  todo apps.", the hardware-to-backend story, the sukti, "build, ship, learn, repeat".
- Remove tics: "actually", "overkill", "unglamorous", repeated sentence shapes.
- No invented metrics, testimonials, logos, or dates. Keep existing provenance lines.
- Specific verbs and concrete nouns. No "seamless", "unlock", "supercharge",
  "elevate", "passionate". No emoji, no em dashes as decoration.

## Motion & accessibility

- Content is visible at t=0. Entrance = transform-only (`initial={{ y: 16 }}`), never
  opacity 0. Duration 200–400ms, ease `[0.22, 1, 0.36, 1]`.
- Hover = color/border/underline only, 150ms. No `hover:scale-105`, no card lift,
  no infinite animation, no parallax.
- `prefers-reduced-motion` is handled globally (`MotionConfig` + CSS). Do not add
  JS animations that bypass it.
- Every interactive target ≥ 44×44px. Visible focus ring (global). Every image has
  meaningful alt text and width/height. Do not introduce client-side XSS paths.

## Anti-slop checklist (agents must self-audit)

- [ ] No glassmorphism, blobs, grid overlays, or decorative layers; the hero aura
      is the only gradient
- [ ] No 3-card feature grid, no identical card sizing across content types
- [ ] No purple/indigo/coral/sky accents; only canvas / paper / flag / danger
- [ ] No raw hex, no Tailwind `zinc-*`, `slate-*`, `emerald-*`, `amber-*`, `white/*`
- [ ] No `rounded-2xl` / `rounded-3xl` / `rounded-full` CTAs
- [ ] No `transition-all`, no `hover:scale`, no `duration-500+` hovers
- [ ] No display weights in body copy, no gradient text, no uppercase sentences
- [ ] No dead links, placeholder copy, invented proof
- [ ] Keyboard: dialog, drawer, tabs, and forms remain operable
- [ ] Code still typechecks and the production build passes
