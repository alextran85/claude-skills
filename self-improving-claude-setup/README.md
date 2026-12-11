# Self-improving Claude setup

Two Claude skills that make Claude learn from my corrections instead of repeating mistakes.

## What it does

It's a loop with three parts:

1. **During the day, I correct Claude.** "Too long." "Put the room on its own line." "Never book me before 10." I don't stop to save anything.
2. **At night, `end-of-day-review` reads my corrections.** It finds every place I said no, rewrote a draft, or gave a thumbs-down. It turns each one into a small proposed fix to a skill or to memory. It writes them to a file and posts a short list. I pick which ones to save.
3. **Once a week, `weekly-memory-cleanup` tidies memory.** It looks for notes that say something is still waiting. It checks each one at the source, like my email or calendar. Then it asks me before clearing anything.

The nightly review also counts drafts I send without changes. After 10 in a row of the same kind, it asks if I want to stop approving that kind every time.

Neither skill changes a rule, a goal or an open item by itself. The weekly cleanup only removes exact duplicate lines and recent-chat notes older than a week. Everything else waits for my yes.

## Why I made it

I kept giving Claude the same correction twice. Fixes I gave in passing just got lost. Now they turn into real changes.

## Setup

For Claude Code, copy both skill folders into your skills folder:

```bash
git clone https://github.com/alextran85/claude-skills.git
cp -r claude-skills/self-improving-claude-setup/skills/* ~/.claude/skills/
```

For Claude.ai, zip each folder in `skills/` and upload it in Settings > Capabilities > Skills.

Then schedule them: `end-of-day-review` late each evening, and `weekly-memory-cleanup` on Sunday afternoon. Both work best when Claude can read your chat history and memory.

## How to use it

- "Review today"
- "Run the weekly memory cleanup"
- After a review: "Save 1 and 3"
- After a cleanup: "Yes, clear the first two"

## Making it yours

- Pick a review folder. The skill uses `agent-review/` in your project folder. Add it to your project's `.gitignore`, because it quotes your messages.
- Point the cleanup at your memory file, like `MEMORY.md`.
- Edit the message kinds in step 6 of `end-of-day-review` to match what you send.
- Have other skills with learnings logs? Add them to step 7 so the review promotes them too.

## How I built it

I built these with Claude. I described the problem, Claude drafted each skill, and I tightened the rules as I ran them.

## License

MIT. See the LICENSE file at the top of this repo.
