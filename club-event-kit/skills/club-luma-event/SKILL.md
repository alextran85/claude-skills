---
name: "club-luma-event"
description: "Create a new student club event on Luma from your club's standard template, including the usual registration questions. Can fill in details from a Google Doc. Learns from each run."
---

# Club Luma event template

Use this skill to set up a new YOUR_CLUB_NAME event on Luma (luma.com), under the YOUR_LUMA_CALENDAR calendar, in the user's browser (through Claude in Chrome or another browser tool). It uses the standard registration form, fills in whatever details are already known, and leaves the rest for the user.

## 1. Gather details
- If the user shares a Google Doc (or another source), read it for the title, date and time, location, description, capacity, partner or company, and any extra questions.
- Use only what the user or the doc provides. Leave missing fields as clear placeholders (for example a title of "[TITLE] | YOUR_CLUB_NAME x [PARTNER]"). Do not invent dates or descriptions.
- Defaults if nothing is said: location YOUR_DEFAULT_VENUE. Capacity: YOUR_DEFAULT_CAPACITY (150 is a good start) with **Over-Capacity Waitlist turned on** (after creating: Registration > Event Capacity > turn on Limit Event Capacity, set the number, turn on Over-Capacity Waitlist, Confirm). The user raises the capacity if needed.

## 2. Create the event (ask first)
- Open luma.com/create, pick the YOUR_LUMA_CALENDAR calendar, and fill in the title, date and time, location and description. Always build a brand-new event this way; never use Luma's "Clone Event", even when the user asks to base it on a past event.
- To reuse a past event's banner: click the image > Choose Image > **Previous Events** and pick it there. Copy a past description by reading it and typing it in.
- Put the room number (e.g. "Room 1234") in the location's **Add Further Instructions** field, after selecting the building.
- Before clicking **Create Event**, confirm with the user. Creating an event publishes it on the calendar, so create it as **Private** unless they say otherwise.

## 3. Add the standard registration questions
Go to Manage Event > Registration > Registration Questions. Add these four, all **required**, in this order:

1. **Dropdown**: "I am a registered club member at YOUR_INTEREST_FORM (Please sign up here prior to filling out this survey)". Options: Yes / No
2. **Text**: "Major(s)?"
3. **Dropdown**: "What year are you?". Options: Freshman / Sophomore / Junior / Senior / Grad
4. **Dropdown**: "How committed and likely would you be in attending this event?". Options: Not sure / Just Curious / Pretty Likely / 100% Coming

Optional add-ons, used only when they fit:
- **Corporate partner event**: an optional **URL** question, "Share your resume with [PARTNER]! (optional link)"
- **Hackathon or large event**: Terms and Conditions (terms), Dietary Restrictions (dropdown: None / Vegetarian / Vegan / Kosher / Halal / Gluten-free / Lactose Intolerant / No red meat / Nut allergy), an emergency contact's name and phone (text), and "How did you find out about this event?" (multi-select: Social Media / Word of mouth / Faculty/Staff / Other)

## 4. Check and hand off
- Read the questions back from the page to check spelling and the required flags.
- Send the user the event link and a short list of the fields still left to fill in.

## 5. Self-improve (always, before finishing)
Ask the user one short question: "Anything you'd like changed in how I set this up next time?" Also notice anything they corrected during this run (wording, options, defaults, steps).
- If something should change for future events, propose an edit to this SKILL.md: change the relevant step, or add a line under **Learned preferences** below, and let the user approve it.
- If it was a one-off for this event only, don't change the skill.

## Learned preferences
- Never clone an existing event; always create a totally new one.
- "Standard" event = the four core questions only, with no resume question.
- Whenever a max capacity is set, always turn on the Over-Capacity Waitlist too.
