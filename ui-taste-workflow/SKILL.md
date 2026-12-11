---
name: "ui-taste-workflow"
description: "Four-phase workflow for UI that looks hand-made: capture a reference's visual DNA, build from real component code, enforce an anti-slop list, then polish in a real browser. Use when the user asks to build, redesign or polish a UI."
---

# UI taste workflow

Supporting files (`references/` and `scripts/` below) live next to this file. If they can't be reached, say so and work from this file alone.

Taste is not invented from a blank screen. It comes from four things, in order:
**references, then real component code, then hard guardrails, then a browser polish loop.**
Each phase writes a file the next phase reads, so the work survives a new session.

Run all four for new UI. For an existing screen, start at phase 3. The user can ask for one phase by name.

Files this workflow keeps in the project root:
- `DESIGN.md`: tokens, rules, Avoid list (phase 1). Every later phase obeys it.
- `ui-review/`: screenshots and the polish report (phase 4).

## Phase 1: Capture visual DNA (before any code)

1. Ask the user for 2-3 references they actually like: live sites or real shipped app screens, not Dribbble shots. If they have none, offer a few from the galleries in `references/resources.md` (Inspora for web looks; Uizze, Mobbin, Refero or pixlpin for real app screens) and let them pick. Never pick the look for them.
2. For each reference, read the page itself (code beats screenshots) and screenshot it at 1440 and 390 with `scripts/shoot.mjs`.
3. Write `DESIGN.md` using this exact shape (adapted from ibelick's extract-taste):
   - `Feels:` one line.
   - `Tokens:` 4-12 CSS variables named by role (`--ground`, `--ink`, `--ink-soft`, `--line`, `--accent`, `--sans`, `--radius`, `--ease`), never by source or poetic names.
   - `Rules:` 3-6 one-line rules, each with a number ("Headings 500 at 44/46, tracking -0.025em"; "hover is colour only, 120ms ease-out"). Layout as shares ("text column about 45% of width"), never pixel coordinates. A rule earns its place only if a capable model told "make it look like this" would get it wrong.
   - `Swaps:` paid fonts replaced by the closest open-licence face.
   - `Avoid:` what this look never does, plus the project's picks from `references/anti-slop.md`.
4. Copy no logos, photos, brand names or text from a reference. Steal the system, not the content.
5. Show the user the `DESIGN.md` and the reference screenshots side by side. Build nothing until they say it looks right.

For deeper captures (motion timing, every hover state) the upstream extract-taste skill does this with a live canvas: `npx skills add ibelick/skills --skill extract-taste`. Optional.

## Phase 2: Build from component code, not from scratch

1. Foundation: shadcn/ui. `npx shadcn@latest init`, then add pieces with `npx shadcn@latest add ...` (`--dry-run` first).
2. Before writing a component, look for real code in `references/resources.md` (beUI, Panelo for dashboards, affectUI or Beautiful UI for AI-product screens, transitions.dev for motion). Install through the shadcn registry where it exists. Check the licence column first: Rare UI requires a visible credit link; Pro tiers cost money and need the user's yes.
3. Restyle every installed piece to `DESIGN.md` tokens. Installed code that still looks like the library's demo is not done.
4. For library choices (toasts, charts, command menu, virtualization) use a `pick-ui-library` skill if you have one. For React structure use `vercel-composition-patterns` and `vercel-react-best-practices`.
5. Content: write real, specific copy for the subject. No lorem ipsum, no invented metrics, testimonials or logos, no default cast names (see anti-slop list).

## Phase 3: Guardrails: kill the slop

1. Load the `frontend-design` skill for direction and the `web-design-guidelines` skill for keyboard, focus and hit targets (it fetches Vercel's live rules).
2. Apply `references/anti-slop.md`. The ban list wins over any default, unless `DESIGN.md` deliberately chose the thing.
3. Run the deterministic scan: `node scripts/slop_scan.mjs <src-dir>`. Fix every FAIL. A WARN needs a fix or a one-line reason in the report. "A check beats a sentence."
4. Run an `audit-ai-design-slop` skill if you have one on the rendered page for the patterns a regex can't see (decorative stacking, fake proof, template repetition). Remove before restyling.

## Phase 4: Stress-test and polish in a real browser

Follow `references/polish.md`. In short, in this order, applying each step's fixes before the next (Emil Kowalski's polish loop):
1. **Break it with real data:** worst-case, empty, one, 1,000 rows; report before fixing.
2. **Stop layout jump:** slow network, cold cache, 390 and 1440; fix the cause, never fade to hide it.
3. **Phone feel:** the `mobile-native` skill.
4. **Motion:** the `review-animations` skill (and `animation-performance` if anything stutters).
5. **Details:** the `emil-design-eng` skill plus the detail rules in `references/polish.md` (concentric radius, optical alignment, tabular numbers).

Screenshot every state at 390 and 1440 with `scripts/shoot.mjs` (default, hover, focus, empty, error, loading, worst-case). Look at each picture. Fix what you see, re-shoot, at most three rounds. "Not verified" is an allowed answer; never claim a state works without a screenshot of it.

## Report

Write `ui-review/REPORT.md` and give the user a short summary:
- what changed, as a `| Before | After | Why |` table (at most 10 rows)
- scan result (FAIL/WARN counts before and after)
- states checked and states not verified
- anything that needs a real phone or the user's decision

At the end, offer (don't write unasked) new `DESIGN.md` rules learned from the user's corrections in this session, each with their reason.