# Daily class check

A Claude skill that checks all my classes every morning and tells me what's due.

## What it does

At 9 AM it goes through Canvas, Piazza, Gradescope and each class website. Then it sends one digest:

- What's due today and in the next 48 hours, missing work first
- Upcoming exams
- New grades and anything marked missing
- What each class is covering right now
- New instructor posts and announcements

It also gets better each run. It keeps a learnings log. Every time I correct it, or a site moves, it writes a one-line note. It reads that log before the next run. Once a few notes pile up, it proposes an edit to its own SKILL.md. I approve it or I don't. It never rewrites itself silently.

## Why I made it

Every class puts deadlines in a different place: Canvas, Piazza, Gradescope, class sites. Checking them all every day was a lot. Now I read one message.

## Setup

For Claude Code, copy the folder into your skills folder:

```bash
git clone https://github.com/alextran85/claude-skills.git
cp -r claude-skills/daily-class-check ~/.claude/skills/daily-class-check
```

For Claude.ai, zip the folder and upload it in Settings > Capabilities > Skills.

Claude needs a browser it can drive where you're already logged in to Canvas, Piazza and Gradescope. It won't type your passwords. If you're logged out, the digest just tells you to log in.

To run it every morning, set it up as a scheduled task at 9 AM in whatever app you use.

## How to use it

- "Run my daily class check"
- "What do I have due?"
- "Anything new on Piazza for EXAMPLE 101?"
- "HW is due 6 PM, not midnight. Remember that for next time."

That last one goes into the learnings log.

## Making it yours

- Fill in the `YOUR_COURSES` table in `SKILL.md`. The row there is fake. Replace it.
- Write one course recipe per class. There's a template. Put the site you trust most first.
- Swap in your links: `YOUR_SCHOOL`, `YOUR_COURSE_ID`, `YOUR_PIAZZA_CLASS_ID`, `YOUR_GRADESCOPE_COURSE_ID`.
- Pick where the learnings log lives: a memory file or a Google Doc. `examples/learnings-log.md` shows the format.
- Fill in each course's AI policy. If a class doesn't allow AI on the work, the skill only tracks deadlines.

## How I built it

I wrote the first version with Claude by walking through my classes one by one. Then I let it run every morning. Each time it got something wrong, I told it, and that became a learnings entry.

## License

MIT. See the LICENSE file at the top of this repo.
