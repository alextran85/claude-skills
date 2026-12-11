# claude-skills

The Claude skills and small tools I use every day as a CS student at the University of Maryland.

Most of these started as one annoying chore: booking a room, checking five class sites, filling a hackathon from a waitlist. I'd ask Claude to do it once, then turn what worked into a skill so it runs the same way next time. Each folder is one build with its own README, setup steps and examples.

## What's in here

### School

| Folder | What it does |
|-|-|
| [daily-class-check](daily-class-check/) | Checks Canvas, Piazza, Gradescope and class sites every morning and sends one "what's due" digest. Gets better from a learnings log. |
| [cmsc351-homework-tutor](cmsc351-homework-tutor/) | Tutors an algorithms problem set topic by topic with guiding questions before any answer. |
| [cmsc351-flashcards](cmsc351-flashcards/) | A one-page, 110-card flashcard site for an algorithms final. No install. |

### Club and campus

| Folder | What it does |
|-|-|
| [umd-room-finder](umd-room-finder/) | Finds which classrooms are free on a given day and builds a color-coded Excel sheet. |
| [cs-event-room-request](cs-event-room-request/) | Fills the CS department's event room request form from a Luma page, then stops for me to check. |
| [room-auto-booker](room-auto-booker/) | Books a weekly meeting room two weeks out and adds it to Google Calendar. |
| [club-event-kit](club-event-kit/) | Sets up a club event on Luma and drafts the Discord post and club email. |
| [club-meeting-notes](club-meeting-notes/) | Turns a meeting transcript into clean notes, files them in Drive and updates the tracker sheet. |
| [hackathon-roster-checker](hackathon-roster-checker/) | Two Python scripts that filled a 350-seat hackathon from a waitlist and caught duplicate signups. |

### Writing and working with agents

| Folder | What it does |
|-|-|
| [plain-and-short-writing](plain-and-short-writing/) | Rewrites messages short and point-first, and strips the patterns that make text sound like AI. |
| [prune-agent-prose](prune-agent-prose/) | Cuts AGENTS.md, CLAUDE.md and skills down to what a blinded eval shows actually helps. |
| [ui-taste-workflow](ui-taste-workflow/) | A four-phase workflow for UI that looks hand-made, with a scanner that flags AI-looking defaults. |
| [self-improving-claude-setup](self-improving-claude-setup/) | A nightly review and a weekly cleanup that turn my corrections into skill and memory fixes. |
| [ai-knowledge-watcher](ai-knowledge-watcher/) | Reads Reddit and X for new AI-engineering posts and keeps only the best, with 10 eval cases. |
| [share-cool-find](share-cool-find/) | Posts a link to Slack and Discord at once with a one or two sentence TL;DR. |

## Using one

Clone the repo once:

```bash
git clone https://github.com/alextran85/claude-skills.git
```

Then follow the setup in the folder you want. For most skills that means copying the folder into `~/.claude/skills/` for Claude Code, or zipping it and uploading it in Claude.ai under Settings > Capabilities > Skills.

Anything personal (my accounts, IDs, class links, club details) is swapped for a placeholder. Most start with `YOUR_`; a few are other ALL_CAPS names like `ADVISOR_EMAIL` or `CLUB_EMAIL`. Each folder's README lists what to fill in.

Some skills expect tools from my own setup, like Claude in Chrome or Google, Slack and Gmail connectors. If you don't have one, swap in what you use.

## License

MIT for my own work. See [LICENSE](LICENSE). Parts that come from other people keep their own licenses:

- `cmsc351-homework-tutor` adapts Jane Street's socratic-tutor skill (MIT). Notice in its `THIRD_PARTY_LICENSE.md`.
- `ui-taste-workflow` adapts rules from impeccable and Anthropic's frontend-design skill (Apache-2.0) and several MIT skills. Notices in its `THIRD_PARTY_LICENSES.md`.
- `prune-agent-prose` and `plain-and-short-writing` build on other people's ideas and credit them in their READMEs.

This is a personal project. It isn't affiliated with or endorsed by Anthropic or the University of Maryland.
