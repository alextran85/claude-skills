---
name: "check-esj"
description: "Check UMD 25Live availability for ESJ classrooms on a given date/time window, build a formatted availability sheet, and put it in your Google Drive folder."
---

# ESJ room availability check (UMD 25Live → Excel → Drive)

Use when the user asks to check whether ESJ rooms are free for an event, or to find when rooms open up on a given day.

All code lives in `scripts/` next to this file:
- `scripts/fetch_rooms.js`: pulls a day of bookings from 25Live (run in the browser).
- `scripts/build_room_sheet.py`: builds the Excel workbook (openpyxl).
- `scripts/sheets_paste.js`: pastes a styled copy into a Google Sheet (Path B).
- `scripts/keep_file_input.js`: keeps Drive's file input reachable for uploads (Path A).

## Before first use: fill these in
| Placeholder | What it is |
|---|---|
| `YOUR_GOOGLE_ACCOUNT` | The Google account that owns the Drive folder (used in `authuser=` URLs) |
| `YOUR_DRIVE_FOLDER_NAME` | The Drive folder the sheet goes in |
| `YOUR_DRIVE_FOLDER_ID` | That folder's ID, from its Drive URL |

## Inputs to confirm (ask once if missing)
- **Event date** (e.g. Fri Mar 6) and **time window** (e.g. 6-7 PM).
- **Rooms**: default to the five below, or whichever 25Live room tabs are open in Chrome.
- **Event name** for the sheet subtitle (default "Club event").

## Known ESJ rooms (25Live location IDs)
These are public UMD classrooms. To use other rooms, change this table and the `IDS` line at the top of `scripts/fetch_rooms.js`.

| Room | ID | Seats |
|---|---|---|
| ESJ 0202 | 2948 | 334 |
| ESJ 0224 | 2951 | 244 |
| ESJ 1224 | 2954 | 156 |
| ESJ 2204 | 2956 | 156 |
| ESJ 2208 | 2957 | 161 |

For another room, take the ID from its 25Live URL: `https://25live.collegenet.com/pro/umd#!/home/location/<ID>/availability/daily`.
Room page link = that same URL pattern.

## Step 1: Get the bookings (Claude in Chrome)
1. Open, or reuse, a tab on `https://25live.collegenet.com/pro/umd`. No sign-in is needed because guest access works.
2. Read `scripts/fetch_rooms.js`, set `IDS` and `DAY` (YYYYMMDD) at the top, and run it in that tab with the JavaScript tool. It returns a JSON list of rooms with their bookings.
3. If the output is truncated, run it for fewer rooms at a time. Building hours are in `space.json` under `hours` (ESJ is normally 7 AM to 10 PM).
4. Spot-check one room by hovering over its last event in the 25Live Availability (Daily) view. The popup shows the exact event time, which should match the data.

## Step 2: Build the workbook
Write `rooms.json` (see `examples/rooms.example.json` for a full fake example):
```json
{"date_label":"Friday, March 6, 2026","pulled":"Mar 4, 2026","event_name":"Club event",
 "event_start":"18:00","event_end":"19:00","hours":"7:00 AM to 10:00 PM","rooms":[ ...output from Step 1... ]}
```
Optional key: `"title"` (defaults to "ESJ Room Availability").

Then run `python3 scripts/build_room_sheet.py rooms.json ESJ_Room_Availability_<MonDD>.xlsx`. If you have the xlsx skill, recalculate with its `scripts/recalc.py` and confirm 0 errors.

The workbook it produces:
- **Overview:** a summary banner, then each room's seats, last class, free-from time, status in the event window and a 25Live link.
- **Timeline:** half-hour red/green grid with the event window in gold.
- **Bookings:** source rows that every formula reads from.

It uses Apple-style colors, 12-hour times, no gridlines and generous spacing.

## Step 3: Put the sheet in Drive, keeping the same formatting

The goal is a sheet in `YOUR_DRIVE_FOLDER_NAME` that looks like the workbook from Step 2: Apple-style colors (see the apple-design skill), no gridlines, a green summary banner, Available/Booked pills, a red/green Timeline and a Bookings tab. A plain pasted table is not good enough.

**Path A: upload the .xlsx (preferred when it works).** Follow the upload steps below. Note: from the Claude in Chrome side panel, `file_upload` refuses files Claude created, so Path A fails there. In that case go straight to Path B.

**Path B: build a styled Google Sheet in the browser (side panel fallback).**
1. In the user's Chrome, open `https://docs.google.com/spreadsheets/u/0/create?authuser=YOUR_GOOGLE_ACCOUNT`. Close any Gemini promo dialog and side panel. Rename it `ESJ_Room_Availability_<MonD>` (e.g. `ESJ_Room_Availability_Mar6`).
2. Click **Move** (folder icon by the title), pick `YOUR_DRIVE_FOLDER_NAME`, click its inline **Move** button, then confirm the "Change who has access?" prompt. Tell the user the sheet is now visible to everyone with access to that folder.
3. Click A1. Read `scripts/sheets_paste.js`, replace `const D = null;` with the same data as `rooms.json`, and run it in the tab. It stores three styled HTML tables and pastes the Overview into A1 using a synthetic paste event (keeps fonts, colors, fills, merges, borders and links).
4. Add a sheet (+ at bottom left), click A1, run `window._esjPaste('timeline')`. Add another sheet, click A1, run `window._esjPaste('bookings')`.
5. Paste does not carry column widths. Set them per tab. Reliable method: click the Name box, type a cell or range (e.g. `C1:AF1`), Enter, press Ctrl+Space to select whole columns, press Alt+/ and type `resize column`, Enter, type the width, Enter. Work right to left. Widths (px):
   - Overview: A 24, B 130, C 80, D 130, E 110, F to G 140
   - Timeline: A 24, C to AF 30 (B stays 100)
   - Bookings: A 24, B to D 110, E 330
6. On each tab: View → Show → Gridlines (uncheck).
7. Rename tabs (double-click): Sheet1 → Overview, Sheet2 → Timeline, Sheet3 → Bookings. Leave Overview selected.
8. Screenshot each tab and compare with the .xlsx from Step 2 before reporting back.

Tips for Path B:
- Do the 25Live pull and Drive work in a **new tab** if the user has an unsubmitted form open, so their form isn't lost.
- Batched browser actions sometimes fail midway; if so, take a screenshot, see what took, and continue step by step.
- Sheets turns the hour labels ("7 AM") into "7:00 AM"; that's fine.

### Path A upload steps (.xlsx)
- **Account:** `YOUR_GOOGLE_ACCOUNT`. Open Drive with `?authuser=YOUR_GOOGLE_ACCOUNT`, then confirm the account button shows that account.
- **Folder:** `YOUR_DRIVE_FOLDER_NAME` (`https://drive.google.com/drive/folders/YOUR_DRIVE_FOLDER_ID`).
- Copy the file into Claude's working directory first, because the Chrome upload tool only accepts files from there.
- The native file picker can't be used. To work around it, run `scripts/keep_file_input.js` in the Drive tab before clicking upload, so Drive's hidden file input stays on the page.
  - **New file:** click New → File upload, find the `type=file` input and use file_upload on it.
  - **Replacing a sheet with the same name:** right-click the file → File information → Manage versions → Upload new version, then use file_upload on the input. This keeps the same link.
- Confirm "upload complete", then open the file in Google Sheets in the user's current tab so they can see it.

## Step 4: Report back
Tell the user the sheet's name and that it's open in a new tab (give the tab title). Briefly list which rooms are free in the window and when each becomes free. Remind them to re-check 25Live before booking, since pending requests may not show.
