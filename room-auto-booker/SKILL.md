---
name: "cbc-officer-meeting"
description: "Book the weekly officer meeting room in ESJ (UMD huddle rooms, esjbooked.umd.edu) two weeks ahead, 5-7 PM, then create the matching meeting event(s) on your officer Google Calendar. Use for the weekly Friday booking routine, or whenever the user asks to book the officer meeting room or add the officer meeting to the calendar."
---

# Officer Meeting: Room Booking + Calendar Event

Default meeting: **5:00-7:00 PM in ESJ 1212 (huddle room)**, booked two weeks ahead. Runs every Friday as a scheduled routine, but also works on demand. Uses Claude in Chrome for the booking site and the Google Calendar connector for the event.

## Settings (fill in before first use)
| Setting | Value |
|---|---|
| Calendar name | `YOUR_CALENDAR_NAME` |
| Calendar ID | `YOUR_CALENDAR_ID` (looks like `...@group.calendar.google.com`; find it with `list_calendars`) |
| Event title | `YOUR_EVENT_TITLE` (e.g. `Officer Meeting`) |
| Reservation title | `YOUR_RESERVATION_TITLE` (e.g. `Officer Meeting`) |
| Main room | ESJ 1212 |
| Backup rooms, in order | 1210, 1208, 1206, 1204 |
| Time | 5:00-7:00 PM, America/New_York |

To use a different room, time or building schedule, change this table and the matching lines below.

## 1. Pick the target date
- Scheduled run: the target is **the current Friday + 14 days** (e.g. run on Fri Mar 6 -> book Fri Mar 20).
- On-demand: if the user names a day ("two weeks from today", a specific date), use that date.
- The site only allows bookings up to exactly 14 days ahead, measured from the current time of day (the cutoff is "now + 14 days"). A slot 14 days out opens at the same clock time 14 days earlier (a 5 PM slot opens at 5 PM two weeks before). If the site says "the latest date and time that can be reserved is ...", that is the limit. If the target slot is past the limit, **do not book a different date**. Stop and notify the user (PushNotification if running as a scheduled task) saying when it will open, and do not create the calendar event.
- Check the real date/time with `date` (server is UTC; Eastern is UTC-5 in winter, UTC-4 in summer).

## 2. Book the room (Claude in Chrome)
Load tools first: ToolSearch `select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__tabs_close_mcp`. Call `tabs_context_mcp` (createIfEmpty), work in a new tab, and close it when done.

1. Open `https://esjbooked.umd.edu/Web/schedule.php?sid=2&sd=YYYY-MM-DD` using the TARGET date (the `sd=` parameter jumps to any date). The user's own account should already be signed in. If it isn't, stop and tell the user.
2. **Wait ~3 seconds, then take a fresh screenshot.** Existing reservations load a moment after the grid appears; a screenshot taken too early can show a room as open when it is not.
3. Rooms are listed top to bottom: 1204, 1206, 1208, 1210, 1212, 1230, 1232. The timeline runs 7 AM to 9 PM in 15-minute cells. Find the columns and rows from the screenshot each time, since they move with the window size.
4. Check what is free on row 1212 for 5-7 PM (see section 3 if it is not fully free).
5. Reserve by **dragging across the time range on that room's row** (left_click_drag). Start just inside the start time and end just before the end time. A "New Reservation" page opens with room, date and times pre-filled. Verify Begin/End and the resource name in a screenshot before continuing.
6. Fill the form:
   - Title of reservation: `YOUR_RESERVATION_TITLE`
   - Description of reservation (required): e.g. `Officer meeting.` (for a split booking: add "(part 1 of 2)" / "(part 2 of 2, continuing from room 1212)")
7. Click the green **Create** button (top right). Wait ~2 s and screenshot: success shows "Your reservation was successfully created!". If it says it could not be made, read the reason, do not retry blindly.
8. Reload the schedule page for the date and confirm the green "My Reservation" block appears.
Max reservation length is 2 hours per booking; two weeks ahead only.

## 3. If 1212 is not free for the full 5-7 PM
1. Book **1212 for whatever part is free** (e.g. 5-6 PM).
2. For the remaining time, book another room in this **preference order: 1210, then 1208, then 1206, then 1204**. Use the first one that is free for the whole remaining time. (1230 and 1232 are not in the preference list; only use them if the user says so.)
3. Never touch or alter other people's reservations.
4. If no room can cover the remaining time, tell the user exactly what is and isn't booked.

## 4. Create the calendar event(s) (Google Calendar connector)
Only after the booking succeeded. Load `mcp__Google_Calendar__create_event` via ToolSearch if deferred.
- Calendar: **`YOUR_CALENDAR_NAME`**. calendarId: `YOUR_CALENDAR_ID` (confirm with `list_calendars` if it ever errors).
- Title: exactly `YOUR_EVENT_TITLE`
- Description: brief, e.g. `Officer meeting.` (mention the room swap time if split)
- Location: short only: `ESJ 1212` or `ESJ 1208` (no building name or extra detail)
- Times in America/New_York (`timeZone` set), e.g. 2026-03-20T17:00:00 to 19:00:00.
- **One room for the whole time -> one event. Room switch -> always TWO separate events, one per room, each with its own times and its own location** (e.g. 5-6 PM `ESJ 1212`, 6-7 PM `ESJ 1208`). Never one big event for a split meeting.
- Do not add attendees (no invites). If editing an existing event, use notificationLevel NONE.

## 5. Report
If anything stops the booking (signed out, the page looks different, the room is taken), say what happened and on which page, and stop there. Don't book a different date, time or room than this skill allows.

Reply briefly: what was booked (rooms, date, times), that the calendar event(s) exist on `YOUR_CALENDAR_NAME`, and anything the officers need to know (e.g. switch rooms at 6 PM). If the run could not book, send a PushNotification with `<routine_summary>` tags leading with the problem; if everything worked and the user is not watching, a short success summary is enough.

## Don'ts
- Don't book a date other than the target, or a different time, without asking.
- Don't create the calendar event if the room was not booked.
- Don't submit anything beyond the reservation form and don't change account settings.
