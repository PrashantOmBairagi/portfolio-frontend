# DESIGN.md — Prashant Bairagi

## Thesis
This site is a runbook for systems in production, not a portfolio of screens.
Every page should answer: what runs, what breaks, what changed, and what I learned.

## References (artifacts, not moods)
- Incident report / postmortem
- Datasheet
- Runbook
- Hardware schematic
- Terminal transcript

## Anti-references
- Dark AI portfolio with a glowing blob
- Purple gradient SaaS
- Beige editorial with Instrument Serif
- Neobrutalist 2026 default

## Color
- paper:      #F2F2ED
- ink:        #161616
- muted:      #5E5E58
- line:       #D5D5CC
- signal:     #D9482B
- diagram:    #1F5C8B
- success:    #2F6B4F
- warning:    #A8641A
- error:      #A33A2A

Dark status page:
- bg:        #111110
- text:      #F2F2ED
- signal:    #D9482B

Rules:
- One signal color per view. Diagram blue is only for diagrams.
- No gradient text. No glow. No decorative grid.
- No raw hex in components. Use tokens.

## Type
- Display/body: IBM Plex Sans (technical documentation provenance)
- Data: IBM Plex Mono (timestamps, versions, latency, IDs)
- Scale: 12, 14, 16, 18, 22, 28, 36, 52, 72
- Display: clamp(40px, 6vw, 72px), weight 600, tracking -0.02em
- Body: 16–18px, line-height 1.55, measure 60–72ch
- Mono is never used for headings or body copy.
- Uppercase only for short tags, never for sentences.

## Space
- Base: 4px
- Section: 96px mobile / 128px desktop
- Group: 24/32/48
- Asymmetry is allowed. Equal spacing everywhere is a failure.

## Radius
- Inputs: 2px
- Panels: 6px
- Tables: 0
- Pills: only for status tags, never for CTAs

## Motion
- One signature: request trace or deploy log.
- Duration: 180–240ms; ease-out.
- No fade-up on content. Content is visible at t=0.
- prefers-reduced-motion: all motion off, no exceptions.

## Components
- Case file: log rail + topology + metrics + failure modes.
- Metric: value + label + period + method + source.
- Manifest row: name + version + used-in.
- Ledger row: issuer + date + score + verify.
- Note: date + title + one-line thesis.

## Copy
- Verbs over adjectives. Numbers over claims.
- No "actually", "seamless", "passionate", "overkill", "unglamorous".
- No "not X, not Y" constructions.
- One metaphor per page.
- Every claim has a source or a date.
- If a sentence could appear on another engineer's site, rewrite it.

## Evidence
- Every project has at least one failure mode and one tradeoff.
- Every metric has a period and a method.
- Every diagram has labeled protocols and one failure path.
- If you cannot measure it, say "last checked" and link the source.

## Review
1. Does the page behave like the system it describes?
2. Is every number sourced?
3. Is every interaction keyboard-operable?
4. Is content visible without JS and with reduced motion?
5. Is there exactly one thing only Prashant could have made?
6. Would a competitor use this headline unchanged?
7. Does any section exist only because a template had it?
