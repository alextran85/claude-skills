---
name: "daily-class-check"
description: "Daily 9 AM check of your current classes (Canvas, Piazza, Gradescope, class sites) compiled into a what's-due digest, and it gets better with each run. Use for the daily class check or 'what do I have due'."
---

# Daily Class Check

Runs every day at 9:00 AM. For each class in YOUR_COURSES, find what's due soon, what's missing, new grades, exam dates, current topics and new announcements, then deliver one digest. Usually nobody is watching when this runs, so never stop to ask questions; report blockers in the digest instead.

## 0. Load learnings first

Before starting, read the learnings log (see "Self-improvement" at the bottom). Apply every rule in it; a rule there overrides this file when they conflict.

## Checklist (copy and tick off per run)

```
- [ ] Learnings log read
- [ ] Canvas logged in? (if not -> stop, see Blockers)
- [ ] Each course: run its own recipe below
- [ ] Cross-check: every item due in the next 7 days and every exam within 14 days appears in the digest
- [ ] Close any tabs you opened
- [ ] Send digest
- [ ] Update learnings log
```

## Tools and conventions

- Use the user's school browser (the one where they're logged in to Canvas). Wait ~2 s after each navigation before reading; Canvas, Piazza and Gradescope load late.
- Open a separate tab per course for its outside sites (Piazza, Gradescope, class website), and close them when done.
- **Canvas API shortcut** (from any Canvas tab, via JS fetch with `Accept: application/json`): `/api/v1/courses?enrollment_state=active` lists course IDs; `/api/v1/courses/<ID>/folders` and `/api/v1/courses/<ID>/files?sort=created_at&order=desc` list files newest first; `/api/v1/announcements?context_codes[]=course_<ID>&start_date=...&end_date=...` lists announcements.
- **Piazza:** the Piazza tab inside Canvas often loads blank. Go straight to the class's Piazza URL and switch classes with the "Class selection" button at the top left. Pinned posts and posts marked "Instr" matter most. Use the "Search posts" box for exam dates and topics; the internal Piazza API rejects requests.
- **Gradescope:** https://www.gradescope.com/ then the course card. The course page lists each assignment's release date, due date, late due date, and status (No Submission / Submitted / score).
- **Google Doc syllabi:** the Docs editor doesn't expose text, so replace `/edit...` at the end of the URL with `/mobilebasic`.
- **Canvas Grades page** (`/courses/<ID>/grades`) is the source of truth for whether something was submitted, late or missing. The Assignments page can say "No submission" for work that was turned in.
- **PrairieTest / PrairieLearn** (if a course uses them): flag any exam or retake reservation today or tomorrow, since some courses count a reserved retake you skip as a 0 (check the course policy). On the PrairieLearn Assessments page, report anything with an "Available credit ... until <date>" deadline in the next 7 days, anything "Not started" that has a deadline, and new or changed scores since the last run.
- **GitLab / GitHub classroom** (if a course uses them): only check that the user is logged in and the current project repo exists. Recent pushes show progress.

## Blockers

- **Logged out** of Canvas (your school's SSO login page shows up): don't type any credentials. The digest is one line: "Canvas is logged out. Log in (use your password manager), then rerun the class check." If only Piazza, Gradescope or GitLab is logged out, note it and keep going with the rest.
- A page fails to load: retry once, then note it and move on.

## Digest format

Start with **Today / next 48 hours** across all courses (missing and overdue items first, then exams). Then a short section per course: **Due soon**, **Exams**, **Status** (missing, new grades, low scores), **Topics right now**, **New posts/announcements**. A course with nothing new gets one line.

Made-up example:

```
**Due today / next 48h**
- EXAMPLE 101 - Problem Set 4 due Tue 11:59 PM, not submitted
- EXAMPLE 202 - Quiz 3 retake reservation on PrairieTest today. A reserved retake you don't attend counts as 0

**EXAMPLE 101**
- Due: Problem Set 4 (released Mon), due Tue 11:59 PM on Gradescope, not submitted
- Exams: Midterm 2 next Thu, 6:30-8:00 PM (two sample exams in Files > Sample Exams)
- Topics: hash tables, binary heaps
- New posts: none from instructors since yesterday
```

## YOUR_COURSES

Fill in one row per class, then write a recipe for each below. The row here is a fake example. Replace it.

| Course | Name | Canvas course URL | Piazza URL | Gradescope URL | Class website | Notes |
|---|---|---|---|---|---|---|
| EXAMPLE 101 | Intro to Made-Up Studies | https://YOUR_SCHOOL.instructure.com/courses/YOUR_COURSE_ID | https://piazza.com/class/YOUR_PIAZZA_CLASS_ID | https://www.gradescope.com/courses/YOUR_GRADESCOPE_COURSE_ID | https://example.edu/example101 | Labs due Mondays 5 PM |

## Course recipes (update each semester)

Copy this template once per course in YOUR_COURSES. Put the sites in the order you want them checked. The site that's most reliable for that course goes first.

### EXAMPLE 101 - Intro to Made-Up Studies (fake example, replace)
- Canvas: YOUR_COURSE_URL (course home, Assignments, Announcements, Grades). **Use the Grades page for status.**
- Meets: YOUR_MEETING_TIMES. Note anything that affects attendance or quizzes.
- **Syllabus:** where it lives (a Canvas page, a PDF, or a Google Doc read through `/mobilebasic`) and what it holds (weekly readings, deadlines, or no dates at all).
Check in this order:
1. **Piazza:** YOUR_PIAZZA_CLASS_URL. Pinned and instructor posts first (homework releases, exam info, grading).
2. **Gradescope:** YOUR_GRADESCOPE_COURSE_URL. Note due dates, late due dates and "No Submission" on anything open.
3. **Canvas Files** (last): the folder where homework PDFs land. Find the newest file and its upload date. Say so when the course posts something for study only.
- **Topics:** where to see what's being taught right now (newest lecture notes, a schedule page).
- **Exams:** where exam dates and sample exams live.
- **Deadlines pattern:** for example "labs open Thursday, due the next Monday 4:55 PM".
- **Late policy:** for example "up to 2 days late at 10% off per day".
- **AI policy:** what the course allows. If AI isn't allowed on the work, this skill only tracks deadlines.

## Self-improvement

This skill improves itself through a **learnings log**: a memory file named `daily-class-check-learnings.md` if memory tools are available; otherwise a Google Doc called "Daily Class Check - Learnings" in your Drive (for example in a folder for this semester). See `examples/learnings-log.md` for the shape.

At the **start** of each run, read it and follow it.

At the **end** of each run, add dated, one-line entries for anything that should change future runs:
- Corrections the user made ("don't report practice quizzes", "HW is due 6 PM, not midnight").
- Site changes found (new URL, renamed folder, a page that moved, a login that broke).
- New patterns (a new exam date, a new course, the professor started posting somewhere new).
- Mistakes caught by the cross-check.
Keep each entry short, and don't add one that repeats something already logged.

**Promote to the skill:** once the log holds 3 or more lasting learnings, or any change to a course recipe, propose an edit to this SKILL.md and let the user approve it. Then mark those log entries "promoted". Never rewrite this file silently.

At the start of each semester, or when the user says a course changed, re-check every course recipe and propose updates.
