"""
Duplicate checker
-----------------
Scans a CSV for two kinds of duplicates, separately:

  * SAME EMAIL -> exact email match (case + whitespace normalized)
  * SAME NAME  -> first + last name match (case + whitespace normalized)

Works on either the Luma CSV or the Google Form CSV.
Auto-detects the right columns regardless of header formatting
(handles trailing spaces, encoding quirks, Luma vs Form naming).

Usage:
    python duplicate_checker.py input.csv
    python duplicate_checker.py input.csv --out-prefix luma

Outputs (in the current folder):
    <prefix>_same_email.csv   -> groups of rows sharing an email
    <prefix>_same_name.csv    -> groups of rows sharing first + last name
"""

import csv
import sys
from pathlib import Path


# ---------- helpers ----------

def norm(s: str) -> str:
    return " ".join((s or "").strip().lower().split())


def find_col(fieldnames, *candidates):
    """Case-insensitive substring match on header names."""
    for cand in candidates:
        c = cand.lower()
        for field in fieldnames or []:
            if field and c in field.lower():
                return field
    return None


def load_csv(path: Path):
    with open(path, newline="", encoding="utf-8-sig") as f:
        rows = list(csv.DictReader(f))
    fields = list(rows[0].keys()) if rows else []
    return rows, fields


# ---------- grouping ----------

def group_by(rows, key_fn):
    """
    Return dict: key -> list of rows with that key.
    Skips rows where key_fn returns empty.
    Only keeps groups with 2+ rows (actual duplicates).
    """
    groups = {}
    for row in rows:
        key = key_fn(row)
        if not key:
            continue
        groups.setdefault(key, []).append(row)
    return {k: v for k, v in groups.items() if len(v) > 1}


# ---------- output ----------

def write_groups(path: Path, groups, headers, row_extractor):
    """
    Write duplicate groups. Each group gets a shared group_id so you can
    sort by it in Excel or Sheets and see dupes clustered together.
    """
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["group_id", "group_size"] + headers)
        for gid, (_, rows) in enumerate(sorted(groups.items()), start=1):
            size = len(rows)
            for row in rows:
                w.writerow([gid, size] + row_extractor(row))


# ---------- main ----------

def main(csv_path: str, out_prefix: str = None):
    path = Path(csv_path)
    rows, fields = load_csv(path)

    if not rows:
        print("No rows found.")
        return

    # auto-detect columns
    email_col = find_col(fields, "UMD Email", "email")
    first_col = find_col(fields, "first_name", "First Name")
    last_col = find_col(fields, "last_name", "Last Name")

    print(f"Loaded {len(rows)} rows from {path.name}")
    print(f"  Email column: {email_col!r}")
    print(f"  Name columns: {first_col!r} + {last_col!r}\n")

    if not email_col or not first_col or not last_col:
        print("ERROR: couldn't find the required columns. Check your headers.")
        sys.exit(1)

    # group duplicates
    email_groups = group_by(rows, lambda r: norm(r.get(email_col, "")))
    name_groups = group_by(
        rows,
        lambda r: (norm(r.get(first_col, "")) + " " + norm(r.get(last_col, ""))).strip()
    )

    total_email_dupes = sum(len(v) for v in email_groups.values())
    total_name_dupes = sum(len(v) for v in name_groups.values())

    print(f"Same-email duplicates: {len(email_groups)} group(s), "
          f"{total_email_dupes} row(s) total")
    print(f"Same-name duplicates:  {len(name_groups)} group(s), "
          f"{total_name_dupes} row(s) total")

    # write outputs
    prefix = out_prefix or path.stem
    headers = ["first_name", "last_name", "email"]
    extract = lambda r: [
        r.get(first_col, ""),
        r.get(last_col, ""),
        r.get(email_col, ""),
    ]

    if email_groups:
        out = Path(f"{prefix}_same_email.csv")
        write_groups(out, email_groups, headers, extract)
        print(f"  -> {out}")

    if name_groups:
        out = Path(f"{prefix}_same_name.csv")
        write_groups(out, name_groups, headers, extract)
        print(f"  -> {out}")

    if not email_groups and not name_groups:
        print("No duplicates found. Clean file!")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python duplicate_checker.py <input.csv> [--out-prefix NAME]")
        sys.exit(1)

    csv_path = sys.argv[1]
    prefix = None
    if "--out-prefix" in sys.argv:
        i = sys.argv.index("--out-prefix")
        prefix = sys.argv[i + 1] if i + 1 < len(sys.argv) else None

    main(csv_path, prefix)
