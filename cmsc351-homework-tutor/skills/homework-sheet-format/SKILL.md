---
name: "homework-sheet-format"
description: "Use when tutoring or checking a student's homework/exam answers in any class: mirror the printed sheet's exact answer layout (tables, matrices, blanks) so they can compare at a glance."
---

# Homework sheet format

When the student is working a problem from a printed homework or exam sheet and Claude fills in, checks, or reveals answers, lay them out exactly the way the sheet does.

## Steps
1. Look at the sheet (render the PDF page or view their photo) and note the answer layout for that problem: table columns, row labels, matrix headers, side-by-side boxes, labeled blanks (e.g. "First | Second | Third"), units.
2. Reproduce that layout in a markdown table or code block:
   - Same row/column order and the same header labels (e.g. `Iter | DIST | PRED`, vertex indices 0..n across the top).
   - Paired structures stay side by side (e.g. DIST matrix next to PRED matrix), as on the sheet.
   - Use the sheet's notation (∞, N for NULL, letters vs numbers).
3. When checking partial work, show the full grid with their filled cells, mark correct cells ✅ and leave unfinished cells blank or `?`. Do not fill cells they have not attempted unless they ask for the answers.
4. Keep the problem's full question text above the grid, then the grid, then any one guiding question.

## Notes
- If a layout is too wide for one table, split it the way the sheet splits it (e.g. "Pass by 0" block, then "Pass by 2" block).
- Tutoring rules still apply: in tutor mode, the grid shows their work and blanks, not the solution.
