# UMD room finder

A Claude skill that checks which UMD rooms are free and builds a clean Excel sheet of it.

## What it does

You give Claude a date and a time window. It pulls that day's bookings from 25Live for a set of rooms. Then it builds a workbook with three tabs:

- **Overview:** each room's seats, when its last class ends, and whether it's free during your event.
- **Timeline:** a half-hour grid. Red is booked, green is free, gold is your event window.
- **Bookings:** every reservation, which the other tabs read from.

It can also put the sheet in a Google Drive folder, either as an upload or as a styled Google Sheet.

It's set up for five public classrooms in ESJ (Edward St. John), but any 25Live room works.

## Why I made it

I book rooms for Claude Builder Club events at UMD. Checking 25Live one room at a time is slow. Now I ask once and get a sheet I can share with the other officers.

## Setup

Claude Code: clone the repo and copy this folder into your skills folder.

```bash
git clone https://github.com/alextran85/claude-skills.git
cp -r claude-skills/umd-room-finder ~/.claude/skills/check-esj
pip install openpyxl
```

Claude.ai: zip the folder and upload it in Settings > Capabilities > Skills.

The 25Live and Drive steps use Claude in Chrome. The workbook script just needs Python 3 and openpyxl.

## How to use it

Try prompts like:

- "Are any ESJ rooms free Friday from 6 to 7 PM?"
- "Check ESJ for March 6, 6 to 8 PM, and put the sheet in Drive."
- "When does ESJ 0202 open up next Tuesday?"

Want to see the workbook without 25Live? Run it on the fake data:

```bash
python3 scripts/build_room_sheet.py examples/rooms.example.json demo.xlsx
```

## Making it yours

Fill these in at the top of `SKILL.md`:

| Placeholder | What to put |
|---|---|
| `YOUR_GOOGLE_ACCOUNT` | The Google account that owns your Drive folder |
| `YOUR_DRIVE_FOLDER_NAME` | The folder the sheet goes in |
| `YOUR_DRIVE_FOLDER_ID` | That folder's ID, from its URL |

To check other rooms, edit the `IDS` line at the top of `scripts/fetch_rooms.js` and the room table in `SKILL.md`. A room's ID is in its 25Live URL. Skip Drive entirely if you just want the .xlsx.

## Files

- `SKILL.md`: the skill Claude follows
- `scripts/fetch_rooms.js`: pulls a day of bookings from 25Live in the browser
- `scripts/build_room_sheet.py`: builds the workbook
- `scripts/sheets_paste.js`: pastes a styled copy into Google Sheets
- `scripts/keep_file_input.js`: helps Claude in Chrome upload to Drive
- `examples/rooms.example.json`: fake data to try it with

## Related folders

These work together for club events:

- `cs-event-room-request`: fills out the UMD CS Meeting & Event Request form
- `room-auto-booker`: books the weekly officer meeting room and adds it to the calendar

## How I built it

I built this with Claude while checking rooms for real events. Claude wrote the 25Live fetch and the workbook script, and we tuned the look together. When something broke, like Drive uploads from the Chrome side panel, we wrote the fix into the skill so it wouldn't happen again.

## License

MIT. See the LICENSE file at the top of this repo.
