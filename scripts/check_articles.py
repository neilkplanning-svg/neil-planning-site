#!/usr/bin/env python3
"""Validate knowledge-center Markdown articles in _articles/ before committing.

Usage:  python3 scripts/check_articles.py            # check every article
        python3 scripts/check_articles.py FILE...    # check specific files

Exits with status 1 and prints the problems if any article breaks the
format documented in README.md ("מרכז ידע: פורמט מאמר"). No dependencies.
"""
import datetime
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARTICLES_DIR = ROOT / "_articles"
HTML_ARTICLES_DIR = ROOT / "articles"

REQUIRED = ["title", "date", "slug", "summary", "category", "level", "tags"]
LEVELS = ["מתחילים", "בינוני", "מתקדמים"]
CATEGORIES = ["השקעות ושוק ההון", 'נדל"ן ומשכנתאות', "כלכלת המשפחה", "מאקרו כלכלה"]
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
FILENAME_RE = re.compile(r"^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$")
SUMMARY_MAX = 300


def parse_front_matter(text):
    """Parse the small YAML subset the format allows:
    `key: value`, `key: "quoted"`, and `key: [a, b, c]`."""
    if not text.startswith("---\n"):
        raise ValueError("הקובץ חייב להתחיל בשורה --- (front matter)")
    end = text.find("\n---\n", 4)
    if end == -1:
        raise ValueError("לא נמצאה שורת --- שסוגרת את ה-front matter")
    data, body = {}, text[end + 5:]
    for n, line in enumerate(text[4:end].split("\n"), start=2):
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        m = re.match(r"^([A-Za-z_]+):\s*(.*)$", line)
        if not m:
            raise ValueError(f"שורה {n} ב-front matter לא בפורמט key: value")
        key, val = m.group(1), m.group(2).strip()
        if val.startswith("[") and val.endswith("]"):
            val = [v.strip().strip('"\'') for v in val[1:-1].split(",") if v.strip()]
        elif len(val) >= 2 and val[0] == val[-1] and val[0] in "\"'":
            val = val[1:-1]
        data[key] = val
    return data, body


def check(path, seen_slugs):
    problems = []
    text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    try:
        fm, body = parse_front_matter(text)
    except ValueError as e:
        return [str(e)]

    for key in REQUIRED:
        if key not in fm or fm[key] in ("", []):
            problems.append(f"שדה חובה חסר: {key}")

    date = None
    if fm.get("date"):
        try:
            date = datetime.date.fromisoformat(str(fm["date"])[:10])
        except ValueError:
            problems.append(f"date חייב להיות בפורמט YYYY-MM-DD (התקבל: {fm['date']})")

    slug = fm.get("slug", "")
    if slug and not SLUG_RE.match(slug):
        problems.append(f"slug חייב להיות באנגלית, אותיות קטנות, ספרות ומקפים בלבד (התקבל: {slug})")
    if slug.startswith("article-"):
        problems.append("slug לא מתחיל ב-article- (הכתובת מוסיפה אותו לבד: /articles/article-<slug>.html)")
    if slug and (HTML_ARTICLES_DIR / f"article-{slug}.html").exists():
        problems.append(f"slug תפוס: כבר קיים המאמר articles/article-{slug}.html. בחרו slug אחר")
    if slug in seen_slugs:
        problems.append(f"slug כפול: {slug} (גם ב-{seen_slugs[slug].name})")
    elif slug:
        seen_slugs[slug] = path

    if fm.get("level") and fm["level"] not in LEVELS:
        problems.append(f"level חייב להיות אחד מ: {' / '.join(LEVELS)} (התקבל: {fm['level']})")

    if fm.get("category") and fm["category"] not in CATEGORIES:
        problems.append(f"category חייב להיות אחד מ: {' / '.join(CATEGORIES)} (התקבל: {fm['category']})")

    if "tags" in fm and not isinstance(fm["tags"], list):
        problems.append("tags חייב להיות רשימה בסוגריים מרובעים, למשל: [חיסכון, משכנתא]")

    if len(fm.get("summary", "")) > SUMMARY_MAX:
        problems.append(f"summary ארוך מדי ({len(fm['summary'])} תווים, מקסימום {SUMMARY_MAX})")

    m = FILENAME_RE.match(path.name)
    if not m:
        problems.append("שם הקובץ חייב להיות YYYY-MM-DD-slug.md")
    else:
        if date and m.group(1) != date.isoformat():
            problems.append(f"התאריך בשם הקובץ ({m.group(1)}) שונה מ-date ({date})")
        if slug and m.group(2) != slug:
            problems.append(f"ה-slug בשם הקובץ ({m.group(2)}) שונה מ-slug ({slug})")

    if re.search(r"^#\s", body, re.M):
        problems.append("אין להשתמש בכותרת # (H1) בגוף המאמר: הכותרת מגיעה מ-title. התחילו מ-##")
    if len(body.split()) < 150:
        problems.append("גוף המאמר קצר מ-150 מילים")

    return problems


def main(argv):
    files = [pathlib.Path(a) for a in argv] or sorted(ARTICLES_DIR.glob("*.md"))
    seen, failed = {}, 0
    for f in files:
        problems = check(f, seen)
        status = "OK " if not problems else "ERR"
        print(f"[{status}] {f.name}")
        for p in problems:
            print(f"      - {p}")
        failed += bool(problems)
    if not files:
        print("לא נמצאו מאמרים ב-_articles/")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
