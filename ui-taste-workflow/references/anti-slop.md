# Anti-slop ban list

Sources: @hewarsaber's 14-item list (X, 2026-12-01), impeccable's detector rules and craft floor (pbakaus/impeccable, Apache-2.0, adapted and condensed), taste-skill copy tells (Leonxlnx/taste-skill, MIT, condensed), and the "tasteful default" clusters from Anthropic's frontend-design skill (anthropics/skills, Apache-2.0). Changed from the originals: rules reworded, condensed and merged into one list. Licenses in ../THIRD_PARTY_LICENSES.md.

A ban holds unless `DESIGN.md` deliberately chose the thing for this subject, with a reason. "It looked nice" is not a reason. `scan` marks rules that `scripts/slop_scan.mjs` checks.

## Hewar's list (all 14)
1. Eyebrow text: tiny tracked uppercase label above a heading or hero pill chip. **Banned outright.** (scan)
2. Pulse icons: pulsing dots that fake liveness. Only for genuinely live data. (scan)
3. Glowing text: coloured zero-offset glows, radial halos, spotlight washes. (scan)
4. Section naming: labels that name the section ("Features", "How it works") instead of saying something.
5. Section separators: decorative rules or dividers between every section.
6. Mixing serif and sans without a reason (contested; allowed when DESIGN.md says why).
7. Emojis anywhere in UI copy or as icons. (scan)
8. Lucide by default: Lucide icon spam, or Lucide used without being a choice. Pick one icon set on purpose, size and stroke matched to text weight. (scan counts imports)
9. Walls of text: lines over 75ch, paragraphs nobody reads.
10. Purple or violet gradients; cyan on dark. (scan)
11. Three feature cards: icon tile + heading + two lines, three across.
12. Fake hero dashboard: an invented product screenshot or metric panel as decoration.
13. Colour names like "ink", "paper", "ember" in visible copy or style guides. (Internal role tokens like `--ink` are fine.)
14. Default cast names: Sarah Chen, Marcus Chen. (scan)

## Second-wave defaults (what models drift to once purple is banned)
- Warm cream background (near #F4F1EA) + serif display + terracotta accent (near #D97757). (scan)
- Near-black with one acid-green or vermilion accent.
- Italic serif hero headline (Fraunces, Recoleta, Playfair).
- Overused faces as a reflex: Inter, Roboto, Geist, Plus Jakarta Sans, Space Grotesk, Fraunces. (scan, WARN)
- Meta strings joined with middle dots, "WORD: fragment" labels, an arrow on every link, monospace as costume.

## Layout and surface
- Nested cards. Cards inside cards are always wrong; use spacing and type.
- The same card treatment on every block; hairline border + wide soft shadow on a whole row.
- Side-stripe accent borders on rounded boxes.
- Numbered section labels 01 / 02 / 03 unless the content is a real sequence.
- Decorative grid-line or stripe backgrounds, glass and blur as decoration.
- Gradient text. (scan)
- Bounce or elastic easing. (scan)
- Auto-scrolling marquees.
- Monotonous spacing: one gap everywhere. Tight inside groups, generous between them; more space above a heading than below.
- Flat type scale: steps under 1.25x.

## Copy
- Ban words: delve, elevate, unlock, unleash, empower, supercharge, seamless, effortless, cutting-edge, revolutionary, transformative, next-level, world-class, best-in-class, game-changer, state-of-the-art, leverage, robust, streamline. (scan) A word that is literal for the trade is allowed.
- Stock lines: "In today's fast-paced world", "Unlock the power of", "Say goodbye to", "Join thousands of", "Trusted by teams worldwide", "It's not just X, it's Y". (scan)
- Residue: lorem ipsum, "[Company Name]", `{{tokens}}`, "Certainly!". (scan)
- Two-fragment headings ("Twelve rooms. Three ways to stay.") more than once; "X. No Y." cadence repeated.
- Stat strips of three or four invented figures; three polished testimonials.
- Default company names: Acme, Northwind, Kestrel, Halcyon, Lumen, Nimbus, Apex, Zenith, Vertex. Default people: Priya, Marcus, Okafor, Maya, Theo, Aisha. (scan)
- Buttons are a verb plus an object ("Save changes", not "Submit"). The same action keeps its name through the flow.

## Quality floor (always)
- Body contrast at least 4.5:1, large text 3:1; secondary text on colour is a tint of that colour, not grey.
- Every state exists: hover, focus-visible, active, disabled, loading, empty, error.
- Hit areas 44px on touch, 40px on dense desktop.
- Body text at least 14px (16px ideal); inputs 16px on mobile; functional text never under 11px.
- Line height 1.5-1.7 for body; measure 65-75ch; `text-wrap: balance` on headings, `pretty` on body.
- Themed browser surfaces: selection colour, focus rings, scrollbars, `tabular-nums` on numbers that change.
- No `transition: all`; never `ease-in` on UI; never `scale(0)`. (scan)
- Never `user-scalable=no` or `maximum-scale=1`; no `100vh` app shells. (scan)
- No content hidden at rest waiting for a reveal script.
