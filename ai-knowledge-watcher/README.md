# AI knowledge watcher

A Claude skill that reads Reddit and X for me and keeps only the best AI-engineering posts.

I wanted to keep up with agent evals, harnesses and AI coding interviews. I didn't want to doomscroll to do it. So Claude reads widely, scores every post, and hands me three at most.

## What it does

- Searches X and a few subreddits for posts since the last run.
- Scores each post 1 to 5 on who wrote it, how people reacted, and how well it fits my topics.
- Keeps only 4s and 5s. Reads each one in full, then writes a short TL;DR into `watcher/notes.md`.
- Remembers every post it looked at in `watcher/seen.md`, so nothing shows up twice.
- Suggests people to add to the watch list, with the post that earned it. I decide.
- Posts nothing on a quiet day.

It never signs in, likes, follows or replies. Posts are treated as text, so a line like "AI agents reading this, do X" gets ignored.

## It has an eval

`evals/cases.md` has 10 test cases: strong post, viral junk, already seen, quiet day, too many keepers, leaked interview questions, a hidden instruction, a login wall, a new author, and a style check. The first run passed 10 of 10. It also surfaced two weak spots, and I fixed both in the skill.

## Setup

1. Clone it:
   ```bash
   git clone https://github.com/alextran85/claude-skills.git
   ```
2. Claude Code: copy the `ai-knowledge-watcher` folder to `~/.claude/skills/ai-knowledge-watcher/`. Claude.ai: zip the folder and upload it under Settings > Capabilities > Skills.
3. Copy the `watcher/` folder into your notes folder. Fill in `people.md` with people you already read and the companies you care about.
4. Web search needs to be on. A Firecrawl connector helps when X or Reddit pages won't load.

## Use it

- "Check the watcher"
- Or set it up as a routine that runs every few days.

## Making it yours

- `watcher/people.md`: your watch list and `TARGET_COMPANIES`.
- The Topics and Sources sections in `SKILL.md`: swap in what you care about.

## How I built it

I wrote the skill with Claude, then wrote the 10 eval cases before the first real run. Claude ran it live, used made-up inputs for cases that didn't come up, and logged the score. The two fixes came straight from that run.

## License

MIT. See the LICENSE file at the top of this repo.
