# Test run: ui-taste-workflow on one sample screen (Dec 9, 2026)

Screen: a club roster panel ("Members of the Claude Builder Club this fall").
Reference for Phase 1: transitions.dev, captured in the browser and written up as DESIGN.md.

| Before | After | Why |
|---|---|---|
| Purple-to-blue gradient hero, gradient text | Near-white ground, ink text, one blue accent from DESIGN.md | Banned default (anti-slop list); tokens come from the reference |
| Pulsing "LIVE" dot, eyebrow label, emoji headers | Plain two-tone heading, no eyebrow, no emoji | Hewar's ban list items, scanner FAILs |
| Fake cast (Sarah Chen, Marcus) and "Seamlessly empower" copy | Real-looking roster copy, plain sentences | Copy bans |
| `transition: all`, bounce easing, scale(0) entry | Specific properties, ease-out, opacity plus small translate, reduced motion respected | review-animations rules |
| Only the happy path | demo, empty, one, error, loading, worst-case data | break-ui: every state built and shot |
| Long email cut off with no domain | Local part truncates, domain always shows | worst-case check at 390px |
| Placeholder "Search by name or email" clipped on phone | "Search members" | caught in the 390px screenshot |

Scanner: before.html 13 FAIL, 6 WARN. after.html 0 FAIL, 0 WARN.
Screenshots: 16 (8 states x 390 and 1440). CLS 0 everywhere, no sideways overflow, focus ring visible. The only console error is the intentionally broken avatar in the worst state, which falls back to initials.

Not verified:
- Phase 2 registry installs (needs a React project and network access from the test browser).
- Real touch devices and screen readers.
- Dark mode (the reference has none).
