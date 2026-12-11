"""
Hackathon roster checker
------------------------
Compares Luma signups against Google Form responses and decides who to
move from waitlist -> attending.

Rules:
  * Priority: the first CAPACITY unique people who signed up on Luma.
    (In the Luma CSV, the LAST row is the first signup, so we reverse.)
  * If one person signed up more than once (same name or same email),
    we keep their EARLIEST signup and flag the rest as duplicates.
  * Duplicates in the Google Form are flagged too.
  * A person is "confirmed" only if they also filled out the Google Form.
  * If fewer than CAPACITY of the priority group confirmed, fill the rest
    of the seats from the later-signup waitlist (form-confirmed, in signup order).
  * Output uses the LUMA email (the one tied to their Luma ticket).
"""

import csv
import sys
from pathlib import Path

CAPACITY = 350


# ---------- small helpers ----------

def norm_email(e: str) -> str:
    return (e or "").strip().lower()


def norm_name(n: str) -> str:
    return " ".join((n or "").strip().lower().split())


def full_name(first: str, last: str) -> str:
    return norm_name(f"{first} {last}")


def find_col(fieldnames, *candidates):
    """Fuzzy column finder. Survives trailing spaces and encoding quirks."""
    for cand in candidates:
        cand_lower = cand.lower()
        for field in fieldnames or []:
            if field and cand_lower in field.lower():
                return field
    return None


def get_email(row, fields, *candidates):
    col = find_col(fields, *candidates)
    return norm_email(row.get(col, "")) if col else ""


def get_name(row, fields):
    first_col = find_col(fields, "first_name", "First Name")
    last_col = find_col(fields, "last_name", "Last Name")
    if first_col and last_col:
        return full_name(row.get(first_col, ""), row.get(last_col, ""))
    return ""


# ---------- loading ----------

def load_luma(path: Path):
    """Return Luma rows in SIGNUP ORDER (oldest first)."""
    with open(path, newline="", encoding="utf-8-sig") as f:
        rows = list(csv.DictReader(f))
    rows.reverse()
    return rows


def load_gform(path: Path):
    with open(path, newline="", encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


# ---------- dedup ----------

def dedupe_rows(rows, fields, email_candidates):
    """
    Dedupe by normalized name OR email. Keeps the earliest row.
    Returns (unique_rows, dup_pairs) where each dup_pair is a dict with:
        original, duplicate, reason
    so callers can show BOTH emails and explain why it matched.
    """
    seen_by_name, seen_by_email = {}, {}
    unique, dup_pairs = [], []

    for row in rows:
        name = get_name(row, fields)
        email = get_email(row, fields, *email_candidates)

        original, reason = None, None
        if name and name in seen_by_name:
            original, reason = seen_by_name[name], "same name"
        elif email and email in seen_by_email:
            original, reason = seen_by_email[email], "same email"

        if original is not None:
            dup_pairs.append({"original": original, "duplicate": row, "reason": reason})
            continue

        if name:
            seen_by_name.setdefault(name, row)
        if email:
            seen_by_email.setdefault(email, row)
        unique.append(row)

    return unique, dup_pairs


# ---------- matching ----------

def build_gform_lookup(gform_rows):
    """
    Index form responses by email (school + account email) and by name.
    The name index stores a LIST so we can detect ambiguity.
    """
    by_email, by_name = {}, {}
    if not gform_rows:
        return by_email, by_name

    fields = list(gform_rows[0].keys())
    umd_email_col = find_col(fields, "UMD Email")
    acct_email_col = find_col(fields, "Email Address")

    for row in gform_rows:
        for col in (umd_email_col, acct_email_col):
            if col:
                e = norm_email(row.get(col, ""))
                if e:
                    by_email.setdefault(e, row)

        name = get_name(row, fields)
        if name:
            by_name.setdefault(name, []).append(row)

    return by_email, by_name


def is_confirmed(luma_row, by_email, by_name, luma_fields):
    """
    Email match = confident confirm.
    Name match = only trusted if EXACTLY ONE form row has that name
    (otherwise it's ambiguous, since two Jane Does would collide).
    """
    email = get_email(luma_row, luma_fields, "email")
    if email and email in by_email:
        return True

    name = get_name(luma_row, luma_fields)
    if name and len(by_name.get(name, [])) == 1:
        return True

    return False


# ---------- output ----------

def write_confirmed(path, rows_with_labels, luma_fields):
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["email", "first_name", "last_name", "source"])
        for r, label in rows_with_labels:
            w.writerow([
                get_email(r, luma_fields, "email"),
                r.get(find_col(luma_fields, "first_name", "First Name"), ""),
                r.get(find_col(luma_fields, "last_name", "Last Name"), ""),
                label,
            ])


def write_missing(path, rows, luma_fields):
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["email", "first_name", "last_name"])
        for r in rows:
            w.writerow([
                get_email(r, luma_fields, "email"),
                r.get(find_col(luma_fields, "first_name", "First Name"), ""),
                r.get(find_col(luma_fields, "last_name", "Last Name"), ""),
            ])


def write_duplicates(path, luma_pairs, gform_pairs, luma_fields, gform_fields):
    """
    One duplicates file. Columns:
      source, first_name, last_name, original_email, duplicate_email, reason
    """
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["source", "first_name", "last_name",
                    "original_email", "duplicate_email", "reason"])

        for pair in luma_pairs:
            orig, dup = pair["original"], pair["duplicate"]
            first_col = find_col(luma_fields, "first_name")
            last_col = find_col(luma_fields, "last_name")
            w.writerow([
                "luma",
                dup.get(first_col, ""),
                dup.get(last_col, ""),
                get_email(orig, luma_fields, "email"),
                get_email(dup, luma_fields, "email"),
                pair["reason"],
            ])

        for pair in gform_pairs:
            orig, dup = pair["original"], pair["duplicate"]
            first_col = find_col(gform_fields, "First Name")
            last_col = find_col(gform_fields, "Last Name")
            # prefer the school email, fall back to the account email for display
            w.writerow([
                "gform",
                dup.get(first_col, ""),
                dup.get(last_col, ""),
                get_email(orig, gform_fields, "UMD Email", "Email Address"),
                get_email(dup, gform_fields, "UMD Email", "Email Address"),
                pair["reason"],
            ])


# ---------- main ----------

def main(luma_csv_path, gform_csv_path):
    luma_rows = load_luma(Path(luma_csv_path))
    gform_rows = load_gform(Path(gform_csv_path))
    luma_fields = list(luma_rows[0].keys()) if luma_rows else []
    gform_fields = list(gform_rows[0].keys()) if gform_rows else []

    print(f"Loaded {len(luma_rows)} Luma signups")
    print(f"Loaded {len(gform_rows)} Google Form responses")

    # --- dedup both files ---
    luma_unique, luma_dupes = dedupe_rows(luma_rows, luma_fields, ["email"])
    gform_unique, gform_dupes = dedupe_rows(
        gform_rows, gform_fields, ["UMD Email", "Email Address"]
    )

    if luma_dupes:
        print(f"Flagged {len(luma_dupes)} duplicate Luma signup(s).")
    if gform_dupes:
        print(f"Flagged {len(gform_dupes)} duplicate Google Form submission(s).")
    print()

    by_email, by_name = build_gform_lookup(gform_unique)

    # --- priority group ---
    priority = luma_unique[:CAPACITY]
    priority_confirmed = [r for r in priority if is_confirmed(r, by_email, by_name, luma_fields)]
    priority_missing = [r for r in priority if not is_confirmed(r, by_email, by_name, luma_fields)]

    pct = (len(priority_confirmed) / len(priority) * 100) if priority else 0
    print(f"Priority group (first {len(priority)} unique Luma signups):")
    print(f"  Completed Google Form: {len(priority_confirmed)} ({pct:.1f}%)")
    print(f"  Missing Google Form:   {len(priority_missing)}")

    # --- fill remaining seats from waitlist ---
    seats_left = CAPACITY - len(priority_confirmed)
    waitlist = luma_unique[CAPACITY:]
    waitlist_confirmed = [r for r in waitlist if is_confirmed(r, by_email, by_name, luma_fields)]
    pulled = waitlist_confirmed[:seats_left] if seats_left > 0 else []

    if seats_left > 0:
        print(f"\n{seats_left} open seats after priority round.")
        print(f"  Pulled from waitlist (form-confirmed, in signup order): {len(pulled)}")
        if len(pulled) < seats_left:
            print(f"  Still short by {seats_left - len(pulled)}: "
                  f"not enough form-confirmed waitlisters to fill the room.")

    final_total = len(priority_confirmed) + len(pulled)
    print(f"\nFinal confirmed attendees: {final_total} / {CAPACITY}")

    # --- write outputs ---
    out_rows = (
        [(r, "priority") for r in priority_confirmed]
        + [(r, "waitlist_pulled") for r in pulled]
    )
    write_confirmed(Path("confirmed_attendees.csv"), out_rows, luma_fields)
    print(f"\nWrote {final_total} emails -> confirmed_attendees.csv")

    if priority_missing:
        write_missing(Path("priority_missing_form.csv"), priority_missing, luma_fields)
        print(f"Wrote {len(priority_missing)} unfilled priority signups -> priority_missing_form.csv")

    if luma_dupes or gform_dupes:
        write_duplicates(Path("duplicates.csv"), luma_dupes, gform_dupes,
                         luma_fields, gform_fields)
        print(f"Wrote {len(luma_dupes) + len(gform_dupes)} duplicate(s) -> duplicates.csv")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python roster_checker.py <luma.csv> <gform.csv>")
        sys.exit(1)
    main(sys.argv[1], sys.argv[2])
