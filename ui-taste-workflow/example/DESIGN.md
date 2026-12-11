# DESIGN.md (test run, reference: transitions.dev home page, captured 2026-12-09)

Feels:  quiet, bright and exact; near-white ground, black ink, one soft blue; pill controls; motion you barely notice
Tokens: --ground #ffffff · --panel #f4f4f5 · --ink #0a0a0a · --ink-soft #6b6b6f · --line rgb(0 0 0 / .08)
        --accent #e8f0fe (fill) / #1a56db (text) · --sans system-ui stack · --radius-pill 999px · --radius 12px
        --ease cubic-bezier(.23,1,.32,1)
Rules:  - Headings 500 weight, 40/46 desktop and 30/36 phone, tracking -0.025em; body 15/22 at 400
        - Section headings two-tone: lead words in --ink, rest in --ink-soft, one sentence, no label above
        - Controls are pills 36px tall (44px hit area on touch); primary is black fill, secondary is --panel fill
        - Lists use hairline dividers (1px --line), no cards around rows; panel radius 12, avatar radius = 12 - 4 inset
        - Hover is colour only, 120ms --ease; press scale .97; nothing moves more than 2px
        - Numbers and dates tabular-nums; content column max 880px, left-aligned
Swaps:  reference uses an Inter-like sans; test uses the system UI stack (no network fonts here)
Avoid:  gradients, glows, eyebrow labels, cards in cards, emoji, coloured shadows, ease-in, uppercase labels
