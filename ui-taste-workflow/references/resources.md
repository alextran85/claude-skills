# Verified resources (checked 2026-12-09)

Verdicts come from reading each site and repo on 2026-12-09. Prices and stars move; recheck before paying for anything. Paid items need the user's yes.

## Phase 1: references

| Source | What it is | How an agent uses it | Cost | Verdict |
|---|---|---|---|---|
| inspora.design | Hand-picked gallery of web work, logos, app icons (one curator) | Screenshots only. The user picks by eye, agent screenshots the original site | Free | Good for picking a look by eye |
| uizze.com | 800k+ real app/web screens, fonts, icons | Remote MCP `https://uizze.com/mcp` (Bearer token), tools `find_ui_references`, `find_ui_materials` | Paid, about $9/mo (sales vary) | Worth it only if you want to pay |
| pixlpin.com | 66k+ real app screens and 100+ flows, with an MCP | MCP, free tier 20 screens/day | Freemium | Good free option for real app screens |
| Mobbin, Refero | Large real-app screen libraries, both have MCPs | MCP | Paid | Alternatives to Uizze |
| extract-taste (ibelick/skills, MIT, 2.9k stars) | Measures a site or image in headless Chrome and rebuilds its design language as a live canvas | `npx skills add ibelick/skills --skill extract-taste` | Free | Optional deep capture; phase 1 of this skill covers the core |

## Phase 2: component code

All install into shadcn/ui. Preview with `--dry-run` or `--diff` before adding.

| Source | Best for | Install | Licence | Verdict |
|---|---|---|---|---|
| shadcn/ui (MIT, 130k stars) | Base primitives | `npx shadcn@latest init`; `npx shadcn@latest add <name>`; MCP: `npx shadcn@latest mcp init --client claude` | MIT | Required foundation |
| beui.dev (MIT, 2.1k stars) | Animated components, blocks, charts, AI-agent pieces | `npx shadcn@latest add @beui/<slug>`; MCP `https://mcp.beui.dev/mcp`; has llms.txt | MIT (Pro tier paid) | Most agent-ready; skip novelty items |
| paneloui.com (MIT free tier, 83 stars, new Nov 2026) | Dashboard pages: sidebar, stats, tables, charts | `npx shadcn@latest add @panelo/<item>` (`-base` suffix for Base UI) | 28 free MIT; Pro $129+ once | Good for dashboards; young project |
| affectui.com (1.2k stars) | Single-file React screens for AI products (runs, tool calls, approvals, traces) | `npx shadcn@latest add https://www.affectui.com/r/<slug>.json`; MCP `https://www.affectui.com/api/mcp`; llms.txt | 75 free MIT; Pro $299 once | Good for AI-product UIs |
| beautifului.dev (MIT, 398 stars) | 21 chat and agent primitives (thinking, streaming, approval card) | Copy from site or GitHub `slev12397/beautiful-ui` | MIT | Small; good for chat UIs |
| transitions.dev (6.8k stars) | 48+ micro-interactions and transitions | Skill: `npx skills add Jakubantalik/transitions.dev`; motion audit `npx transitions-agent` (0-100 score, no account) | Free core (no redistribution); tools MIT; Pro paid | Worth using; the audit fits phase 4 too |
| rareui.com (2.7k stars) | 31 one-off animated effects | `npx shadcn@latest add swamimalode07/rare-ui/<item>` | MIT + Commons Clause + **required visible credit link** | Only for one standout effect, never a default |

Also worth knowing: shadcn's own AI Elements, the `@react-bits` registry, 21st.dev.

## Phase 3: design skills this workflow builds on

| Skill | Upstream | This workflow |
|---|---|---|
| taste-skill (Leonxlnx, @lexnlin on X) | Leonxlnx/taste-skill, MIT, marketing sites only, heavy (Node 22 + Chrome scripts) | Copy-tell bans folded into anti-slop.md |
| impeccable (@pbakaus) | pbakaus/impeccable, Apache-2.0, 24 commands, 62 detector rules | Top detector rules folded into anti-slop.md and slop_scan.mjs |
| Emil Kowalski design eng + animation | emilkowalski/skills, MIT (emil-design-eng, review-animations, animation-performance, mobile-native and more) | Called directly in phase 4 |
| make-interfaces-feel-better (@jakubkrehel) | MIT, 19 principles | Core rules condensed in polish.md |
| web-interface-guidelines (Vercel) | vercel-labs/web-interface-guidelines, MIT (web-design-guidelines skill fetches the live rules) | Called in phase 3 |
| Anti-slop list (@hewarsaber) | X post, Dec 1 2026, 14 items | All 14 in anti-slop.md |
| Polish loop (aiforui.dev/polish) | 5 skills in order | break-ui and fix-layout-shift condensed in polish.md |

## Phase 4: browser loop tools

- `scripts/shoot.mjs` in this skill (Playwright, 390 and 1440, named states).
- Alternatives: Vercel agent-browser, Playwright MCP, Chrome DevTools MCP (adds performance traces), or Claude in Chrome on your own machine.
