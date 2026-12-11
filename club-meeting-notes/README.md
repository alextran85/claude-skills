# Club meeting notes

A Claude skill that turns a meeting transcript into clean notes, files them in Google Drive, and logs them in a tracker sheet.

## What it does

- Takes a Wispr Flow meeting, a pasted transcript, or rough notes.
- Figures out which team met and when, using your calendar and the attendee list.
- Writes the notes in one fixed template: TL;DR, agenda, discussion, decisions, action items, open questions, next meeting, links.
- Saves a Google Doc in the right team folder, under a semester subfolder.
- Adds a row to the team's tab in a tracking sheet, with a link to the doc.
- Never makes up names, dates or decisions. Gaps become `[PLACEHOLDER: ...]` and it lists them for you.

## Why I made it

I built this for the Claude Builder Club at UMD. Our teams meet a lot. I wanted every meeting filed in the same spot, in the same format, without anyone typing it up.

## Setup

1. Clone the repo.

```bash
git clone https://github.com/alextran85/claude-skills.git
```

2. Install the skill.
   - Claude Code: copy the `club-meeting-notes` folder into `~/.claude/skills/club-meeting-notes/`. The skill is `SKILL.md` at its root.
   - Claude.ai: zip the folder and upload it in Settings > Capabilities > Skills.

3. Connect Google Drive, Google Docs and Google Sheets. Wispr Flow and Google Calendar connectors are optional but help a lot.

## How to use it

- "File today's events meeting from Wispr."
- "Here's the transcript from our officer meeting. Write it up and log it."
- "Find last Saturday's ops meeting and file it."

There's a made-up sample of the output in `examples/sample-notes.md`.

## Making it yours

- `YOUR_NOTES_FOLDER_ID`: the Drive folder that holds your team folders
- `YOUR_TRACKER_SHEET_ID`: the tracking spreadsheet
- The team table in "Where things live": your teams, codes and tracker tab names
- "Learned context": a line per team with who's on it, so the skill can tell meetings apart

Your tracker needs one tab per team with these headers in A to H: Date, Team, Meeting Title, Type, Summary, Key Decisions, Note-taker, Notes Link.

## How I built it

I built this with Claude on real meetings. I'd ask Claude to file one, fix what it got wrong, and fold the fix back into the skill. The Wispr search tip in step 1 came from a run that errored.

## License

MIT. See the LICENSE file at the top of this repo.
