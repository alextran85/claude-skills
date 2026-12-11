---
name: "club-meeting-notes"
description: "File a student club team meeting: turn a transcript, Wispr Flow meeting, or rough notes into the club notes template, save it to the right team folder in Google Drive, and log it in the tracking sheet. Learns from each run."
---

# Club meeting notes: format, file, and log

Use this when the user (or any club officer) wants a meeting written up and filed under the club's meeting-notes system. If your club keeps a guide doc for this system in the notes folder, read it with Drive `read_file_content` first. If anything here conflicts with that guide, the guide wins.

## Where things live

- Root folder: your team meetings folder, Drive folder ID `YOUR_NOTES_FOLDER_ID`.
- Team folders inside it. Find their IDs with Drive `search_files` using `parentId = 'YOUR_NOTES_FOLDER_ID' and mimeType = 'application/vnd.google-apps.folder'`.
- Example team layout (edit this table to match your club):

| Folder | Team code | Tracker tab |
| --- | --- | --- |
| [00] Officer Meetings | OFF | Officer |
| [01] Finance | FIN | Finance |
| [02] Sponsorship | SPN | Sponsorship |
| [03] Internal Operations | OPS | Internal Ops |
| [04] Events | EVT | Events |

  If the folders are named only `[00]` to `[04]`, match them by number.
- Access: the Drive, Docs and Sheets connectors sign in as one Google account. If that isn't the account that owns the club folders, share the root folder with it as Editor so the connectors can file directly. If a search can't see the root folder, say so and fall back to a browser signed in to the club account instead of stopping.
- Inside each team folder, file notes under a semester subfolder (`Fall 2026`, `Spring 2027`). Fall runs Aug through Dec, Spring runs Jan through May. If the subfolder doesn't exist, create it with Drive `create_file` (mimeType `application/vnd.google-apps.folder`).
- The tracker is the spreadsheet at the top of the root folder (ID `YOUR_TRACKER_SHEET_ID`). If that ID fails, find it by searching that parentId with `mimeType = 'application/vnd.google-apps.spreadsheet'`.

## Steps

1. **Get the source material.**
   - Wispr Flow meeting: use the Wispr Flow connector (`search_meetings`, `get_meeting` with the transcript, or `resolve_share_link` for a notes.wisprflow.ai link). Convert UTC times to your local time zone before writing them.
   - To find meetings, call `search_meetings` with a high `limit` (200) and no `sort` or `until`; those two made it error. Wispr may also hold class lectures and untitled recordings: skip lectures, and open untitled ones to check whether they are a team meeting.
   - Tell the team from who speaks and what's discussed, using the rosters under Learned context. Before filing, read the team's tracker tab so a meeting that's already logged isn't filed twice.
   - Pasted transcript, notes, or attached file: read it.
   - Work out the **team** and the **meeting date** yourself before asking: check the Wispr Flow meeting's title, calendar event and participants, and the club's Google Calendars. Ask one short question only if they still don't make the team clear.

1b. **Do the due diligence before drafting.** Fill gaps from real sources instead of leaving placeholders:
   - Attendees and absent: the Wispr Flow participants and the calendar event's guest list.
   - Facilitator, time and place: the calendar event.
   - Owners and due dates: only what the transcript says; cross-check any date against the calendar.
   - Links: docs, Luma events or Slack threads mentioned in the meeting, found in Drive or Slack.
   - Check the team's tracker tab and last meeting's notes for open action items, and mark their Status from what this meeting says.
   Anything still unknown after this becomes a `[PLACEHOLDER: what's needed]`.

2. **Write the notes in the template.** Keep every heading, in this order:

```
# YYYY-MM-DD | TEAM | Meeting Title

Date / Time and place / Team / Facilitator / Note-taker / Attendees / Absent / Notes source

## TL;DR          (2 or 3 sentences: what the meeting was about and what came out of it)
## Agenda
## Discussion     (### one subheading per topic, short bullets)
## Decisions      (one line each)
## Action items   (table: Task | Owner | Due | Status)
## Open questions / parking lot
## Next meeting
## Links
```

   Rules:
   - Only write what the source says. Never invent names, owners, dates, rooms, or decisions. A missing detail becomes `[PLACEHOLDER: what's needed]`, and you list it for the user at the end.
   - TL;DR, Decisions, and Action items must always be filled in. If the source has no decisions, write "None recorded."
   - Keep a recurring meeting's title the same every week (for example, "Weekly Officer Meeting").
   - Notes source: "AI transcript (Wispr Flow), reviewed by [name]" or "Typed live by [name]".

3. **File it, don't wait.** By default this runs end to end. Once the team and date are clear, go straight to creating the doc and logging the row; the user reviews the filed doc afterward. Stop and ask first only if the source is ambiguous about which meeting it is, or it would overwrite or duplicate an existing doc or tracker row. (If the user prefers to review a draft first, change this step.)

4. **Create the Google Doc.** If you have a Google Workspace skill, read it first. Then call Drive `create_file` with `contentMimeType: "text/html"`, the notes as HTML (`<h1>`, `<h2>`, `<h3>`, `<p>`, `<ul>`, `<ol>`, `<b>`, `<table border="1">`), `parentId` set to the semester subfolder, and the title `YYYY-MM-DD | TEAM | Meeting Title`. If there are two meetings for the same team on the same day, add the 24-hour time after the date (`YYYY-MM-DD 1400 | EVT | ...`). Check the result with `read_file_content`.

5. **Optionally save the raw transcript.** If the user wants it kept, save it next to the notes with the same name plus ` (Transcript)`.

6. **Log it in the tracker.** Use `get_values` on the team's tab to find the first empty row, then write one row to columns A to H:

| A Date | B Team | C Meeting Title | D Type | E Summary | F Key Decisions | G Note-taker | H Notes Link |
| --- | --- | --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD | team code | title | Recurring / One-off / Planning / Retro | the TL;DR, as 1 line if possible | 1 to 3 short lines, separated by "; " | name | `=HYPERLINK("<doc url>", "Open notes")` |

   - Write the date so Sheets reads it as a date, not text.
   - If the tab or its headers don't exist yet, stop and tell the user rather than restructuring the sheet. Never edit an "All Meetings" tab that fills itself by formula.
   - Read the row back to check it.

7. **Verify, then report back.** Read the doc and the tracker row back and fix anything wrong. Then report in a few lines: the doc title linked to the doc, which tab and row you logged, what you filled in from the calendar or other sources, and any `[PLACEHOLDER]`s left to fill.

8. **Self-improve (always, before finishing).** Notice anything the user corrected or added during this run (a folder, an ID, a team member, a naming rule, a step), and anything that failed and how you got around it. If it should change future runs, propose an edit to this SKILL.md: change the relevant step, or add a line under **Learned context** below, with the date. One-offs for a single meeting don't go in the skill.

## Learned context
- Team rosters (fill in): `OPS meets <day>. Members: <name> (lead), <name> (<role>), ...`. One line per team helps the skill tell meetings apart.
- If Wispr Flow is the note-taker, write "Wispr Flow (AI)" in Note-taker and link the Wispr share link under Links. Type is "Recurring" for regular team meetings.

## Don'ts

- Don't move, rename, or trash existing files unless asked.
- Don't change sharing settings.
- Don't send the notes to anyone (email, Discord) unless asked. If asked to announce something, use the club's usual message voice.
