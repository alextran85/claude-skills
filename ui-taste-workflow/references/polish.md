# Phase 4: polish loop

Order from Emil Kowalski's "Polish Your Product" (aiforui.dev/polish, MIT skills). Apply each step's fixes before starting the next. Steps 1 and 2 are condensed from his break-ui and fix-layout-shift skills (`npx skills add emilkowalski/skills` adds the full versions). Steps 3-5 call skills from the same set. Changed from the originals: condensed and reworded. License in ../THIRD_PARTY_LICENSES.md.

## 1. Break it with real data
Posture: the most annoying real user. Worst-case values are plausible, never random garbage.
- Map every rendered value: field, source, type, limit, optional?
- Build datasets: Demo, Worst case (failures spread across rows), Empty, One, Huge (1,000+ rows). Inject at the data boundary (fixtures, mocks, props), never by editing the component.
- Wire a dev-only toggle for them (persist it in the URL, e.g. `?data=worst`).
- Check at the real container width, at 320 and the widest, at 200% zoom, in dark mode.
- The breaks that ship: the very short name, the missing avatar, "1 members", the empty list, long emails, translated labels.
- **Report Broken / Ugly / Fragile before fixing.**

Fixes that usually apply:
| Symptom | Fix |
|---|---|
| Text overflows a flex/grid child | `min-width: 0` / `minmax(0, 1fr)` |
| Email or URL runs off the edge | `overflow-wrap: anywhere` |
| Avatar squished | `flex-shrink: 0` |
| Trailing action pushed off | `min-width: 0` on the middle, `flex-shrink: 0` on the action |
| Badge wraps | `white-space: nowrap; flex-shrink: 0` |
| "1 members" | `Intl.PluralRules` |
| Raw or jittering numbers | `Intl.NumberFormat` + `tabular-nums` |
| Broken image | `onError` fallback to initials |
| Ellipsis hides the value | `title` or tooltip |
| 1,000 rows stutter | virtualize or paginate |

Truncation: wrap names, end-truncate secondary metadata, middle-truncate file names, emails and hashes, clamp card previews. **Never truncate numbers, amounts or dates.**

## 2. Stop layout jump
- Test slow 4G, cache off, at 390 and 1440.
- Fix the cause: reserved space, explicit image dimensions, matched fallback font metrics, fixed-width numbers, skeletons the same size as the content.
- **Never hide, fade or delay content to mask a shift.** A fade on moving content is a slower jump.
- After interaction, check: form errors pushing the button, label changes resizing buttons (Save to Saving...), counters moving neighbours, hover adding bold or a border, dialogs removing the scrollbar, toasts and banners.

## 3. Phone feel
Run the `mobile-native` skill. Minimum: hover gated by `@media (hover: hover) and (pointer: fine)`, `100dvh` not `100vh`, inputs 16px+, `touch-action: manipulation`, safe-area insets with `viewport-fit=cover`. Flag anything that needs a real phone.

## 4. Motion
Run the `review-animations` skill. Key numbers: UI motion under 300ms (press 100-160ms, tooltip 125-200ms, dropdown 150-250ms); ease-out for enter and exit, never ease-in; start at scale 0.95 with opacity 0, never scale(0); popovers scale from their trigger; exit faster than enter; never animate keyboard-initiated or 100-times-a-day actions; animate only transform and opacity; respect `prefers-reduced-motion`.
Optional second opinion: `npx transitions-agent` scores motion 0-100 locally.

## 5. Details
Run the `emil-design-eng` skill (its `| Before | After | Why |` table is the report format). Also check these from make-interfaces-feel-better (Jakub Krehel, MIT):
- Concentric radius: outer radius = inner radius + padding.
- Optical alignment over geometric: icons in buttons, play triangles.
- Shadows for elevation, borders for structure (dividers, selected, focus).
- `tabular-nums` on any number that updates.
- `text-wrap: balance` on headings, `pretty` on body.
- Images get a 1px outline at 10% black (light) or 10% white (dark).
- Press feedback `scale(0.96)`, never below 0.95.
- No animation on first page load for presence-animated lists.
- Never `transition: all`; `will-change` only for transform/opacity/filter, only when the first frame stutters.
- Hit area 44x44 touch, 40x40 dense desktop, via a pseudo-element.
- Icon stroke matches text weight (1.5px next to 400, 2px next to 600); one icon set per surface.

## Screenshot loop
`node scripts/shoot.mjs <url-or-file> --out ui-review/shots --states default,hover,focus,empty,error,loading,worst`
States other than default/hover/focus are reached by URL query (`?state=empty`) or a `data-state` hook the page provides; add that hook in step 1. Look at every picture yourself. Fix, re-shoot, three rounds at most. Anything unseen is "Not verified" in the report.
