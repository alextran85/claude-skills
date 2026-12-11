# Hackathon roster checker

Two small Python scripts I wrote with Claude to fill a 350-seat hackathon from a waitlist.

We took signups on Luma, then asked people to fill out a Google Form to confirm. Hundreds of people, two spreadsheets, lots of duplicates. Doing it by hand wasn't going to work. These scripts did it in a few seconds.

## What it does

`roster_checker.py` takes your Luma export and your Google Form export and tells you who gets a seat.

- Puts people in signup order. Luma lists the newest signup first, so it flips the rows.
- Drops repeat signups. Same name or same email counts as one person. It keeps the earliest one.
- Gives priority to the first 350 unique signups.
- Only confirms someone if they also filled out the form. Email match first. A name match only counts if exactly one form row has that name.
- If seats are still open, it fills them from the waitlist, in signup order.

It writes three files:

- `confirmed_attendees.csv`: who gets in, and whether they came from the priority group or the waitlist
- `priority_missing_form.csv`: early signups who never did the form, so you can nudge them
- `duplicates.csv`: every repeat it dropped, with both emails and why it matched

`duplicate_checker.py` is the quick check I ran first. Point it at either CSV and it groups rows that share an email or a full name.

## Setup

You just need Python 3. No packages to install.

```bash
git clone https://github.com/alextran85/claude-skills.git
cd claude-skills/hackathon-roster-checker
```

## Run it

Export your Luma guest list and your Google Form responses as CSV. Then:

```bash
python roster_checker.py luma.csv gform.csv
python duplicate_checker.py gform.csv --out-prefix gform
```

Want to try it first? There's fake data in `examples/`. Set `CAPACITY = 3` at the top of `roster_checker.py` and run it on those two files.

## Making it yours

- Change `CAPACITY` at the top of `roster_checker.py`.
- Columns are found by name, so small header differences are fine. It looks for `email`, `first_name` and `last_name` on Luma, and `UMD Email`, `Email Address`, `First Name` and `Last Name` on the form. Rename those in `find_col` calls if your form asks different questions.
- Your exports have real people's info in them. Keep them out of git. The `.gitignore` here skips every CSV except the examples.

## How I built it

I built this in a chat with Claude the week of the event. I described the rules, Claude wrote the first version, and we fixed edge cases as they came up: reversed signup order, two people with the same name, people who used a different email on the form. Each fix was one more message.

## License

MIT. See the LICENSE file at the top of this repo.
