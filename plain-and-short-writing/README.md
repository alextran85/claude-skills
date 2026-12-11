# Plain and short

A Claude skill that makes my messages short, point-first, and not sound like AI.

I write a lot of club emails and team chats. Drafts from Claude kept coming back too long and too polished. Stuff like "I hope this email finds you well" and "it's not just a workshop, it's a chance to build". This skill is the last pass on anything that goes out in my name.

## What it does

- Puts the point or the deadline in the first line.
- Cuts backstory, repeat thanks and "here's what I'm about to say" lines.
- Keeps every date, time, room and link.
- Checks for AI patterns by their shape. A banned-word list fails because a model just picks a synonym.
  - Strong patterns get fixed on sight: contrast frames, setup-then-reveal, stock closers, assistant leftovers, inflated importance, em dashes.
  - Weak patterns only get fixed when two or more show up together.
- Never adds a fact, reason or feeling that wasn't in the draft.
- Keeps my own habits, like "Just wanted to" and exclamation marks on thanks. Those stay because they're how I write.
- Has a length and shape target for each place I write: team chat, club email, email to staff, Discord, Piazza.
- Check mode: ask "does this sound like AI?" and it lists the patterns it finds instead of rewriting.

## Setup

1. Clone it:
   ```bash
   git clone https://github.com/alextran85/claude-skills.git
   ```
2. Claude Code: copy the `plain-and-short-writing` folder to `~/.claude/skills/plain-and-short/`. Claude.ai: zip the folder and upload it under Settings > Capabilities > Skills.
3. Works best next to a style profile skill that describes how you write. Without one, it still cuts and checks, but it won't know your greeting or sign-off.

## Use it

- "Make this shorter: ..."
- "Does this sound like AI?"
- "tldr this for the team chat"

## Making it yours

- Swap my voice habits at the top of `SKILL.md` for yours.
- Edit the surface table for where you write.
- `prompts/upgrade-from-a-source.md` is how I upgrade the skill when I find a new writing guide.

## How I tested it

I don't trust "looks better". So I ran a blind test: real messages I sent, turned into facts-only briefs, drafted by a plain model, then rewritten by the old and new skill. Three fresh judges compared both rewrites to what I actually sent, without knowing which was which. Their notes drove the last round of fixes, like the never-add rule and keeping hedges like "from what I understand". The method is in `testing/HOW-TO-TEST.md`. The real messages stay private because they have other people's names in them.

## How I built it

Claude read a stack of open-source writing and anti-slop guides, pulled out the rules that fit short student messages, and folded them into one skill. Then it ran the blind test with fresh Claude judges.

## Credits

The AI-pattern check draws on ideas from these open-source projects: humanizer, stop-slop, no-ai-slop, avoid-ai-writing, talk-normal, sloptrim and vale-ai-tells. The shape borrows from bottom line up front, Smart Brevity, and plain-language guidelines. The rules here are reworded and condensed from their ideas for short student messages.

## License

MIT. See the LICENSE file at the top of this repo.
