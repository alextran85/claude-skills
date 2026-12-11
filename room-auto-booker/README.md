# Room auto booker

A Claude skill that books a weekly meeting room two weeks out and adds it to Google Calendar.

## What it does

It's built for UMD's ESJ huddle rooms on esjbooked.umd.edu. Every Friday, Claude books the same slot two weeks ahead.

- Works out the target date: this Friday plus 14 days.
- Opens the booking site in your browser and checks the room is really free.
- Drags across the time slot and fills the reservation form.
- If the main room is only free for part of the time, it books that part. Then it covers the rest with the next free room on your backup list.
- Creates the calendar event after the booking works. One event per room, so a room switch is easy to see.
- Never books a different date or time, and never touches anyone else's reservation.

## Why I made it

The site only opens a slot exactly two weeks ahead. Our Claude Builder Club officer meeting is every week, and booking it by hand every Friday is easy to forget. Now a routine does it.

## Setup

Claude Code: clone the repo and copy this folder into your skills folder.

```bash
git clone https://github.com/alextran85/claude-skills.git
cp -r claude-skills/room-auto-booker ~/.claude/skills/cbc-officer-meeting
```

Claude.ai: zip the folder and upload it in Settings > Capabilities > Skills.

It needs Claude in Chrome, signed in to the booking site, and the Google Calendar connector. To run it weekly, set it up as a scheduled task for Friday.

## How to use it

- "Book the officer meeting room."
- "Book the officer meeting for two weeks from today."
- "Add the officer meeting to the calendar for March 20."

## Making it yours

Fill in the Settings table at the top of `SKILL.md`:

| Placeholder | What to put |
|---|---|
| `YOUR_CALENDAR_NAME` | The Google Calendar the meeting goes on |
| `YOUR_CALENDAR_ID` | That calendar's ID (Claude can find it with `list_calendars`) |
| `YOUR_EVENT_TITLE` | The calendar event title |
| `YOUR_RESERVATION_TITLE` | The title on the room reservation |

The main room, backup rooms and time are in the same table. Change them there and in the matching steps. Other buildings that use the same booking software should work with a new URL and room list.

## How I built it

I built this with Claude. Small fixes went into the skill as they came up: wait a few seconds before trusting the grid, never book past the two week limit, and split a meeting into two events when the room changes.

## License

MIT. See the LICENSE file at the top of this repo.
