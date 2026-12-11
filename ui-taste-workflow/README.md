# UI taste workflow

A Claude skill for building UI that looks hand-made instead of AI-generated.

You know the look. Purple gradient, tiny uppercase label over the heading, three feature cards, "Seamlessly empower your team". I wanted Claude to stop doing that. Taste doesn't come from a blank screen, so this skill makes Claude work from real references and real component code, then checks its own work.

## What it does

Four phases. Each one writes a file the next one reads.

1. **Capture the look.** You pick 2 or 3 sites you actually like. Claude screenshots them and writes a `DESIGN.md`: tokens, a few rules with real numbers, and an Avoid list. Nothing gets built until you say it looks right.
2. **Build from real components.** shadcn/ui as the base, plus vetted component libraries listed in `references/resources.md`. Everything gets restyled to your tokens.
3. **Kill the slop.** A ban list (`references/anti-slop.md`) plus a scanner script that fails the build on things like gradient text, `transition: all`, emoji in UI and default names like "Sarah Chen".
4. **Polish in a real browser.** Break it with worst-case data, stop layout jumps, check phone feel and motion, then screenshot every state at 390 and 1440 wide.

## See it work

`example/` has a real test run on a club roster screen:

- `before.html`: the classic AI version.
- `after.html`: after the workflow. Open it with `?state=worst`, `?state=empty`, `?state=loading` or `?state=error`.
- `DESIGN.md` and `REPORT.md`: what changed and why.

The scanner went from 13 FAIL and 6 WARN on the before page to 0 and 0 on the after page. Try it:

```bash
node scripts/slop_scan.mjs example/before.html
node scripts/slop_scan.mjs example/after.html
```

## Setup

1. Clone it:
   ```bash
   git clone https://github.com/alextran85/claude-skills.git
   ```
2. Claude Code: copy the `ui-taste-workflow` folder to `~/.claude/skills/ui-taste-workflow/`. Claude.ai: zip the folder and upload it under Settings > Capabilities > Skills.
3. For screenshots, install Playwright in your project: `npm i -D playwright-core`.
4. Optional but helpful: the design skills it calls in phases 3 and 4 (frontend-design, web-design-guidelines, and Emil Kowalski's skills via `npx skills add emilkowalski/skills`). It still runs without them.

## Use it

- "Build a settings page with the UI taste workflow"
- "Run phase 3 on this screen"
- "Polish this page in the browser"

## Scripts

- `scripts/slop_scan.mjs`: no dependencies. `node scripts/slop_scan.mjs src/`. Exits 1 on any FAIL.
- `scripts/shoot.mjs`: screenshots every state at phone and desktop width, and logs console errors, sideways overflow and layout shift.

## How I built it

I saw a post about designing with AI that linked a bunch of skills and tools. I had Claude read every one, check the licenses and star counts, and keep what was worth it. Then it wrote the workflow, the scanner and the screenshot script, and tested everything on the sample screen in `example/`.

## Credits

This pulls ideas from a lot of people's work. Full list with licenses in `references/resources.md`.

- Anti-slop list: @hewarsaber's 14-item list on X
- impeccable by pbakaus (Apache-2.0): detector rules, adapted
- taste-skill by Leonxlnx, @lexnlin on X (MIT): copy tells
- extract-taste by ibelick (MIT): the DESIGN.md shape
- Emil Kowalski's skills and "Polish Your Product" (MIT): the phase 4 order
- make-interfaces-feel-better by Jakub Krehel (MIT): detail rules
- Vercel web-interface-guidelines (MIT)
- Anthropic's frontend-design skill (Apache-2.0): the "tasteful default" clusters

## License

MIT for my own files (see the LICENSE file at the top of this repo). The adapted parts are `references/anti-slop.md`, `references/polish.md`, `scripts/slop_scan.mjs` and the DESIGN.md format in `SKILL.md`. They keep their original licenses, and the notices are in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
