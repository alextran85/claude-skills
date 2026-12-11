# CS event room request

A Claude skill that fills out the UMD CS Meeting & Event Request form for a club event.

## What it does

You give Claude a Luma link. It reads the event page and fills the CS department's room request form in your browser. Then it stops so you can check everything.

- Sorts the event first: corporate-sponsored, public club event, or internal officer meeting.
- Fills your fixed contact info, the event details from Luma, and your room and time defaults.
- Knows the form's quirks, like the 7 PM end time limit and the Access vs. Start time error.
- Submits only after you say so.
- Finds the confirmation email and grabs the submission number.
- For corporate events in ESJ, drafts the email to the ESJ room scheduler. It never sends it.
- Logs each booking so the next one starts from a close match.

## Why I made it

I submit this form for a lot of Claude Builder Club events. Most fields are the same every time. I wanted Claude to handle the busywork while I keep the final say.

## Setup

Claude Code: clone the repo and copy this folder into your skills folder.

```bash
git clone https://github.com/alextran85/claude-skills.git
cp -r claude-skills/cs-event-room-request ~/.claude/skills/cs-room-request
```

Claude.ai: zip the folder and upload it in Settings > Capabilities > Skills.

It uses Claude in Chrome to fill the form and Gmail in the browser for the confirmation and draft.

## How to use it

- "Request a room for this event: [Luma link]"
- "Fill out the CS room form for our officer meeting next Friday, 6 to 7 PM, IRB 2107."
- "This one's corporate. Check ESJ and fill the form: [Luma link]"

For corporate events it runs the `check-esj` skill first, from the `umd-room-finder` folder in this repo.

## Fill these in first

Open `SKILL.md` and replace every placeholder:

| Placeholder | What to put |
|---|---|
| `YOUR_NAME` | Your full name, as the primary contact |
| `YOUR_UID` | Your UMD UID number |
| `YOUR_EMAIL` | Your UMD email |
| `YOUR_PHONE` | Your phone number |
| `YOUR_ROLE` | Your title in the org, for the email signature |
| `YOUR_ORG_NAME` | Your student org's name |
| `YOUR_GOOGLE_ACCOUNT` | The Google account Claude opens Gmail with |
| `ADVISOR_NAME` | Your org advisor's name |
| `ADVISOR_EMAIL` | Your org advisor's email |
| `ESJ_SCHEDULER_NAME` | The staff contact who reserves ESJ rooms for corporate events |
| `ESJ_SCHEDULER_EMAIL` | That contact's email |
| `CORPORATE_RELATIONS_EMAIL` | The CS corporate relations office email |
| `SPECIAL_EVENTS_EMAIL` | The CS special events email, for urgent requests |

Keep your filled-in copy private. It has your UID and phone number in it. The Event log at the bottom starts with two made-up examples. Swap them for real bookings as you go.

## How I built it

I built this with Claude while filling the form for real events. Each time the form threw an error or I fixed some wording, Claude wrote it into the skill. The Event log at the end is how it keeps learning.

## License

MIT. See the LICENSE file at the top of this repo.
