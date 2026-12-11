---
name: "club-event-announcement"
description: "Drafts student club event announcements in your voice, a Discord post and a club email, from the event's Instagram post, Luma page and your past Discord announcements. Use when you ask for a club announcement, Discord message, club email, day-of reminder or thank-you recap."
---

# Club event announcement

Turns one YOUR_CLUB_NAME event into **drafts** in the user's voice: a Discord post and a club email. Drafts only. The user posts on Discord and sends the email themselves; never post, send or schedule either.

Work in the user's browser (through Claude in Chrome or another browser tool). They should be signed in there to Instagram, Luma and Discord. If a Gmail connector is set up, it should be the club account (CLUB_EMAIL).

## Quick start

User: "Write the Discord and email for our intro workshop" plus an Instagram link.
You: read the post, the Luma page and their last announcements, then hand back both drafts with open placeholders listed.

## Workflow

Copy this checklist and tick it as you go:

```
- [ ] 1. Pick the kind: launch, day-of reminder, or thank-you recap
- [ ] 2. Collect the facts from Instagram and Luma
- [ ] 3. Refresh the voice from Discord and the last club email
- [ ] 4. Draft Discord + email from the Templates section below, then run an AI-pattern check on both
- [ ] 5. Hand off, then ask what to change next time
```

### 1. Pick the kind
- **Launch**: the first announcement of an event (default).
- **Day-of reminder**: "happening today / in under an hour". Discord only, short.
- **Thank-you recap**: after the event; thanks, a link to slides or recording if the user gives one, and what's next.
Ask only if their message doesn't make it clear.

### 2. Collect the facts
Done when each fact below has a value or a named gap.
- **Instagram**: the post they link, else the newest on YOUR_INSTAGRAM. Read the caption (side panel) and look at the flyer image: it often holds the date, building, a QR "Register here" and tags like "Last event of the semester!".
- **Luma**: the YOUR_LUMA_CALENDAR calendar (or luma.com/home) lists upcoming events. Open the public event page (luma.com/xxxxxxxx) and read the date, time, **About Event** and **Location**. The room often sits at the end of the description or under Location.
- Where they disagree, Luma wins for date, time and room. Tell the user about the mismatch.

Facts: title, weekday and date, start and end time, building and room, partner (if any), what attendees learn or do, perks or prizes, what to bring, who it's open to, Luma link.

A fact no source states stays a caps placeholder, e.g. `ROOM TBD`. Never fill a gap from memory.

### 3. Refresh the voice
Read your newest 5+ posts in the announcements channel of YOUR_DISCORD_SERVER (the channel opens at the newest post; scroll up to load more). For email, search the club Gmail for `in:sent "links inside"` and read the newest.

If Discord shows a sign-in page, stop and ask the user to sign in themselves. Never type their password.

Done when you can name their current opener, headline line, section labels, sign-off and footer. If they differ from the templates, follow the latest posts and tell the user what changed.

### 4. Draft
Fill the matching template in the Templates section. Write the event copy fresh, in the user's voice: upbeat, short lines, their usual greeting, a one- or two-line hook about what students are going through right now, 3 bullets under "What you'll learn", one line per perk. See the Examples section for the shape.

Then do an AI-pattern pass on both drafts: cut filler, hype words (seamless, leverage, robust, unlock), "not X but Y" lines and long sentences. If you have a plain-language or writing-style skill, run it here.

Done when both drafts use every fact from step 2, every placeholder is visible in caps, and footers match the template character for character.

### 5. Hand off
Show both drafts in full, ready to copy (Discord in a code block so markdown survives). Then in a line or two: open placeholders and where you looked, and any typo or mismatch you saw on Luma or Instagram.

Ask: "Anything you'd like changed in how I write these next time?" If they name a lasting change, propose an edit to this skill (change the step or add a line under **Learned preferences**) for them to approve. A one-off for this event doesn't change the skill.

## Learned preferences
- Discord sign-off is "YOUR_SIGNOFF_LINE," / "Friends from YOUR_CLUB_NAME", then the footer link row, then `@everyone` on its own line.
- Discord embeds: only the Luma RSVP link may show an embed. Wrap every other URL in angle brackets, e.g. `[**Discord**](<YOUR_DISCORD_SERVER>)`, so Discord doesn't preview it. Leave the Luma link bare.
- Discord "Refer Friends" link and the email "Interest Form" link both go to YOUR_INTEREST_FORM.
- Email subject for a same-week event: `🎉<Event name> THIS <DAY> <M/D> - links inside`.
- The club email goes To CLUB_EMAIL with members in Bcc; the user chooses the list, so leave recipients out of the draft.
- If the club Gmail already adds a signature with the club links, the email ends at "YOUR_SIGNOFF_LINE." with no sign-off or link rows below it.
- In the email, paste links as the bare URL (https://luma.com/...), never a google.com/url?q= redirect copied from another mail.

## Templates

`<...>` marks a slot. Keep everything else, footers included, exactly as written once you've filled in your placeholders.

### Discord launch (announcements channel)

Discord markdown. `<server emoji>` means your server's custom emoji shortcodes (e.g. `:wave:`), or leave it out.

```
<Your greeting>!! <server emoji>

<One or two lines of seasonal hook: what students are going through right now and how this event helps.>

**<Event title> | <YOUR_CLUB_NAME x PARTNER, if any> | <Weekday>, <Month> <Day><st/nd/rd/th> @ <Building and room> | <Start> - <End>**
<One or two sentences: what the event is and what attendees walk away with.>

**What you'll learn**
- <outcome>
- <outcome>
- <outcome>

**Perks**
- <perk>
- <perk>

**What to bring:** <items>

Open to all <your school> students, so bring a friend!

:point_right: RSVP on Luma: <luma link>

YOUR_SIGNOFF_LINE,
Friends from YOUR_CLUB_NAME

[**Refer Friends**](<YOUR_INTEREST_FORM>) | [**Discord**](<YOUR_DISCORD_SERVER>) | [**Instagram**](<YOUR_INSTAGRAM>) | [**LinkedIn**](<YOUR_LINKEDIN>)
@everyone
```

### Email launch (club list, sent from CLUB_EMAIL)

The user bolds the headline, key phrases and the field labels in Gmail; the draft is plain text and they format it.

```
Subject: 🎉<Event title> THIS <WEEKDAY> <M/D> - links inside

<Your greeting>!

<Same hook as the Discord post.>

<emoji> <EVENT TITLE IN CAPS> - <Weekday>, <Month> <Day><st/nd/rd/th> @ <Building and room> | <Start> - <End>

Join us for a <kind of event> <on topic>. <What attendees walk away with.>

What you'll learn:
- <outcome>
- <outcome>
- <outcome>

Perks:
- <perk>
- <perk>

What to bring: <items>

Date: <Weekday>, <Month> <Day><st/nd/rd/th>
Time: <Start> - <End>
Location: <Building and room>

👉 RSVP on Luma: <luma link>

Open to all <your school> students, so feel free to bring a friend. See you guys THIS <WEEKDAY>!

--
Stay connected: Links are in the signoff below.

YOUR_SIGNOFF_LINE.
```

### Discord day-of reminder

Short. No hook paragraph, no perks list.

```
<Your greeting>!!! <server emoji>
@everyone

Friendly reminder: our <Event title> is happening <today at <time> / in under an hour>!
<One line on what they'll get out of it.>

See y'all there!

**Event Info:**
<Event title> - <Weekday>, <Month> <Day> @ <Building and room> | <Start> - <End>
:point_right: Luma: <luma link>
```

### Discord thank-you recap

```
<Your greeting>!!
@everyone

Thank you so much for coming out to <Event title> <last night / on Friday>!

<One or two lines: a highlight, and thanks to the partner or speaker by name if there was one.>

<If the user gives links: "Here are the slides / recording from the event: <link>">

**Upcoming events**
- <Event> - <Date>
- <Event> - Updates soon

YOUR_SIGNOFF_LINE,
Friends from YOUR_CLUB_NAME

[**Refer Friends**](<YOUR_INTEREST_FORM>) | [**Discord**](<YOUR_DISCORD_SERVER>) | [**Instagram**](<YOUR_INSTAGRAM>) | [**LinkedIn**](<YOUR_LINKEDIN>)
```

## Examples (made up)

Copy the shape, not the event details. These events are invented.

### Launch, Discord

```
Hey everyone!! :wave:

Finals are coming up fast. We're running a workshop on using AI to plan your studying. Check it out below!

**Study Smarter with AI | Example Club | Thursday, March 4th @ Library (ROOM TBD) | 6 PM - 7 PM**
A hands-on workshop on building a study plan with an AI assistant. You'll leave with a plan for your next exam and a few prompts you can reuse.

**What you'll learn**
- Turn your syllabus into a week-by-week review plan
- Make practice questions from your own notes
- Check answers without just copying them

**Perks**
- Free snacks
- Raffle for a pair of headphones

**What to bring:** Your laptop and one class you're worried about

Open to all students, so bring a friend!

:point_right: RSVP on Luma: https://luma.com/example

Stay curious,
Friends from Example Club

[footer link row]
@everyone
```

### Launch, email

Subject: `🎉Study Smarter with AI THIS THURSDAY 3/4 - links inside`

```
Hey everyone!

Finals are coming up fast. We're running a workshop on using AI to plan your studying.

📚 STUDY SMARTER WITH AI - Thursday, March 4th @ Library | 6:00 PM - 7:00 PM

Join us for a hands-on workshop on building a study plan with an AI assistant. You'll leave with a plan for your next exam and a few prompts you can reuse.
...
Date: Thursday, March 4th
Time: 6:00 PM - 7:00 PM
Location: Library (ROOM TBD; UPDATES ON LUMA)

👉 RSVP on Luma: https://luma.com/example

Open to all students, so feel free to bring a friend. See you guys THIS THURSDAY!
```

### Day-of reminder, Discord

```
Hey everyone!!!
@everyone

Friendly reminder: our Study Smarter with AI workshop is happening in just under an hour!
Come grab a snack and leave with a real study plan.

See y'all there!

Event Info:
Study Smarter with AI - Thursday March 4th @ Library Room 101 | 6:00 PM - 7:00 PM
Luma: https://luma.com/example
```

### Thank-you recap, Discord

```
Hey everyone!!

Thank you so much for coming out to the study workshop last Thursday!

The questions you asked were exactly the energy we were hoping for.

Upcoming events
Resume Night - April 2nd
Spring Social - Updates Soon

Stay curious
```
