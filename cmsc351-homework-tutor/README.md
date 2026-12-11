# CMSC 351 homework tutor

A Claude skill that tutors you through an algorithms problem set without handing you the answers.

## What it does

You give Claude your homework or sample exam PDF. It goes topic by topic:

1. A quick summary of what your professor's notes say about the topic.
2. A practice problem in the same format as the real one, labeled as practice.
3. The real problem, with one guiding question at a time. You write the answers.
4. A cell by cell check of your answers, laid out like the printed sheet.

It tracks a skill map from 0 to 5 for each topic. Levels only go up after you get it right more than once without help. It re-tests old topics without warning. Graphs and trees get drawn as SVGs, and it redraws them so you never scroll back.

There are two skills in here:

- `skills/cmsc351-homework-tutor/`: the tutor itself.
- `skills/homework-sheet-format/`: lays answers out exactly like the printed sheet, so you can compare at a glance. Works for any class.

I built it for CMSC 351 at UMD. It works for other proof-heavy algorithms classes too. Point it at your own course notes.

## Why I made it

I wanted to actually learn the material before exams. So I wanted Claude to ask me questions and let me do the work.

## Setup

For Claude Code, copy both skill folders into your skills folder:

```bash
git clone https://github.com/alextran85/claude-skills.git
cp -r claude-skills/cmsc351-homework-tutor/skills/* ~/.claude/skills/
```

For Claude.ai, zip each folder in `skills/` and upload it in Settings > Capabilities > Skills.

## How to use it

- "Tutor me through HW5" (with the PDF attached)
- "Let's do the sample final, most recent exam first"
- "Start the spanning trees part from the beginning"
- "show progress", "harder", "easier", "just tell me"
- "save state" at the end, then "resume from:" next time

## Making it yours

- Set `YOUR_COURSE_NOTES_URL` in `skills/cmsc351-homework-tutor/SKILL.md` to your professor's course notes. Or upload the notes to your project.
- Taking a different class? Rename the skill and change the topic list in Part 1.
- Change the mastery target (default 4/5) in Part 3 if you want.

## How I built it

I started from a general Socratic tutoring skill and used it with Claude on my real homework. Each time something bugged me, like scrolling back to find a graph, I asked Claude to add a rule. The sheet layout rule came from wanting to check my answers against the printed page fast.

## Credits

The tutoring loop and skill map are adapted from Jane Street's [socratic-tutor](https://github.com/janestreet/agent_skills/tree/master/socratic-tutor) skill, MIT licensed. Their license and copyright notice are in [THIRD_PARTY_LICENSE.md](THIRD_PARTY_LICENSE.md).

## License

MIT. See the LICENSE file at the top of this repo.
