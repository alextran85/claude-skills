# Club event kit

Two Claude skills that set up a club event on Luma and write the announcements for it.

## What it does

- `club-luma-event` makes a new event on Luma from your club's template. It fills in what it knows, adds your standard registration questions, and turns on a waitlist. It asks before it creates anything.
- `club-event-announcement` reads the event's Instagram post and Luma page, plus your last few Discord posts. Then it drafts a Discord announcement and a club email in your voice. It covers launches, day-of reminders and thank-you recaps.

Both only draft or prep. You post, send and publish.

## Why I made it

I built this for the Claude Builder Club at UMD, where I'm VP of Internal Communications. Every event meant the same Luma setup and the same two announcements. I wanted that to take minutes, and to sound like me.

## Setup

1. Clone the repo.

```bash
git clone https://github.com/alextran85/claude-skills.git
```

2. Install the skills.
   - Claude Code: copy each folder in `club-event-kit/skills/` into `~/.claude/skills/`.
   - Claude.ai: zip each skill folder and upload it in Settings > Capabilities > Skills.

3. Both skills work in a browser. Use Claude in Chrome, or another browser tool, and be signed in to Luma, Instagram and Discord. A Gmail connector helps the announcement skill find your past emails.

## How to use it

- "Make a Luma event for our resume workshop on March 4, 6 to 7 PM. Details are in this doc."
- "Set up a hackathon event on Luma with the big-event questions."
- "Write the Discord post and club email for this event" plus the Instagram link.
- "Draft a day-of reminder for tonight's workshop."
- "Write a thank-you recap. Here are the slides."

## Making it yours

Fill in these placeholders in both `SKILL.md` files:

- `YOUR_CLUB_NAME`: your club's name
- `YOUR_LUMA_CALENDAR`: your club's Luma calendar
- `YOUR_DISCORD_SERVER`: your Discord invite link
- `YOUR_INSTAGRAM`: your club's Instagram page
- `YOUR_LINKEDIN`, `YOUR_INTEREST_FORM`: footer links. Drop any you don't use.
- `CLUB_EMAIL`: the club inbox you send from
- `YOUR_SIGNOFF_LINE`: your sign-off
- `YOUR_DEFAULT_VENUE`, `YOUR_DEFAULT_CAPACITY`: event defaults

Then edit the four registration questions and the templates so they match how your club does things. Both skills end by asking what to change next time, so they get closer to your style the more you use them.

## How I built it

I wrote these with Claude while running real events. I'd do the task once with Claude in the browser, then turn what worked into a skill. Each time I fixed something, like a missing waitlist or a link that previewed in Discord, it went into the skill's "Learned preferences" list.

## License

MIT. See the LICENSE file at the top of this repo.
