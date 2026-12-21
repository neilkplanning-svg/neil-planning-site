# Neil Kappel - אתר תכנון פיננסי

אתר מקצועי לשירותי תכנון פיננסי למשפחות.

## מבנה האתר

```
neil-planning-site-main/
├── index.html           # דף הבית
├── about.html           # אודות ניל
├── knowledge.html       # מרכז ידע
├── resources.html       # מקורות מידע
├── blog/index.html      # אינדקס הבלוג (נבנה ע"י Jekyll)
├── _blog/               # מאמרי הבלוג (Markdown), ראו "בלוג: פורמט מאמר"
├── _layouts/, _includes/, _data/, _config.yml  # תבניות והגדרות Jekyll לבלוג
├── scripts/check_blog.py # בדיקת פורמט מאמרים
├── style.css            # עיצוב האתר
├── script.js            # פונקציונליות JavaScript
├── sitemap.xml          # מפת אתר לגוגל
├── robots.txt           # הוראות לבוטים
├── SETUP_INSTRUCTIONS.md # הוראות הגדרה מפורטות
├── tools/
│   ├── tool-compound.html      # מחשבון ריבית דריבית
│   ├── tool-loan.html          # מחשבון הלוואה
│   ├── tool-leverage.html      # מחשבון מינוף (LTV)
│   ├── tool-refinance.html     # כדאיות מחזור
│   └── tool-invest-leverage.html # כדאיות מינוף להשקעה
└── articles/
    └── article-basics.html     # מאמר יסודות הכלכלה
```

## טכנולוגיות

- HTML5 Semantic
- CSS3 (CSS Variables, Flexbox, Grid)
- JavaScript ES6+
- Chart.js לגרפים
- Font Awesome לאיקונים
- Google Fonts (Heebo, Montserrat)

## התקנה מהירה

1. העלו את הקבצים לשרת
2. מזהה הקונטיינר של Google Tag Manager (`GTM-54K4VQW6`) מוגדר ב-`GTM_ID` בקובץ `analytics.js` (ראו "מדידה והמרות" למטה)
3. הגדירו SSL certificate
4. הגישו sitemap ל-Google Search Console

## מדידה והמרות (GTM + GA4)

כל העמודים טוענים את `analytics.js` בראש ה-`<head>`. הקובץ טוען את Google Tag Manager (לפי `GTM_ID`) ודוחף ל-`dataLayer` את האירועים הבאים:

| אירוע | מתי | פרמטרים עיקריים |
|---|---|---|
| `book_call_click` | לחיצה על קישור לקביעת שיחה (יומן Google) | `link_url`, `link_text`, `click_location` |
| `whatsapp_click` | לחיצה על קישור וואטסאפ | כנ"ל |
| `phone_click` | לחיצה על קישור `tel:` | כנ"ל |
| `email_click` | לחיצה על קישור `mailto:` | כנ"ל |
| `generate_lead` | שליחה מוצלחת של טופס יצירת הקשר | `form_id`, `has_email`, `has_phone` |
| `calculator_use` | שימוש ראשון במחשבון בכל צפייה בעמוד | `calculator_name`, `interaction` |
| `affiliate_click` | לחיצה על קישור שותף (`data-partner`) | `partner`, `link_type` |

לכל האירועים מצורף גם `page_path`. תוכן הטופס והסכומים שהוזנו במחשבונים **לא** נשלחים.

הגדרה ב-GTM (פעם אחת):
1. תג **Google Tag** עם מזהה ה-GA4 (`G-...`), טריגר: Initialization – All Pages.
2. משתני Data Layer: `link_url`, `link_text`, `click_location`, `calculator_name`, `form_id`, `partner`.
3. טריגר **Custom Event** עם Regex: `^(book_call_click|whatsapp_click|phone_click|email_click|generate_lead|calculator_use|affiliate_click)$`.
4. תג **GA4 Event** עם Event Name = `{{Event}}`, הפרמטרים מהמשתנים, והטריגר מסעיף 3.
5. ב-GA4: Admin → Events → סמנו כ-Key event את האירועים הרצויים.

בדיקה מקומית: בקונסול של הדפדפן `window.dataLayer` מציג את האירועים גם לפני שהוגדר מזהה GTM.

## בלוג: פורמט מאמר

האתר מתארח ב-**GitHub Pages**, שבונה אותו אוטומטית עם Jekyll בכל עדכון של `main`. כל דפי ה-HTML הקיימים מתפרסמים כמו שהם (אין להם front matter ולכן Jekyll לא נוגע בהם). Jekyll משמש רק לבלוג: **כל מאמר הוא קובץ Markdown אחד** בתיקייה `_blog/`, ו-GitHub Pages הופך אותו לדף HTML בעיצוב האתר. אין שלב build ידני ואין שרת נוסף.

### מה נוצר אוטומטית מכל מאמר
- דף המאמר: `https://nk-planning.co.il/blog/<slug>.html` (תבנית: `_layouts/blog-article.html`), עם תאריך בעברית, תג רמה, זמן קריאה, תגיות, הערת "מידע כללי ולא ייעוץ השקעות" בסוף המאמר, כפתורי קביעת שיחה ווואטסאפ ונתוני SEO (Open Graph ו-Schema.org).
- כרטיס בעמוד האינדקס `blog/` (מהחדש לישן), עם סינון לפי רמה. אפשר לקשר ישירות לסינון: `blog/?level=beginner` / `intermediate` / `advanced`.
- רשומה ב-`sitemap.xml`.

### שם הקובץ
`_blog/YYYY-MM-DD-slug.md`, למשל `_blog/2026-12-28-mortgage-basics.md`. התאריך וה-slug בשם הקובץ חייבים להיות זהים לשדות `date` ו-`slug`.

### הפורמט המלא
דוגמה חיה: `_blog/2026-12-21-emergency-fund.md`.

```markdown
---
title: "כותרת המאמר"
date: 2026-12-28
slug: mortgage-basics
summary: "משפט או שניים שמופיעים בכרטיס באינדקס, מתחת לכותרת ובתיאור לגוגל."
tags: [משכנתא, ריבית]
level: מתחילים
---

פסקת פתיחה...

## כותרת משנה

טקסט, **הדגשות**, רשימות, טבלאות, ציטוטים (>) וקישורים.
```

| שדה | חובה | כללים |
|---|---|---|
| `title` | כן | בתוך מירכאות כפולות. אם יש מירכאות בכותרת עצמה, השתמשו ב-״ (גרשיים עבריים) |
| `date` | כן | `YYYY-MM-DD`. זה גם תאריך הפרסום |
| `slug` | כן | אנגלית בלבד: אותיות קטנות, ספרות ומקפים (`mortgage-basics`). קובע את כתובת הדף, ולכן לא משנים אותו אחרי פרסום |
| `summary` | כן | עד 300 תווים, בתוך מירכאות כפולות |
| `tags` | כן | רשימה בסוגריים מרובעים: `[חיסכון, משכנתא]` |
| `level` | כן | בדיוק אחד מ: `מתחילים` / `בינוני` / `מתקדמים` (מוגדר ב-`_data/blog_levels.yml`) |
| `published` | לא | `published: false` משאיר את המאמר כטיוטה בריפו בלי לפרסם אותו |
| `last_modified_at` | לא | `YYYY-MM-DD` של עדכון מהותי. מתעדכן ב-sitemap וב-Schema.org |

### כללי כתיבה לגוף המאמר
- **לא** לכתוב כותרת `#` (H1): הכותרת מגיעה מ-`title`. מתחילים מ-`##`.
- קישורים פנימיים יחסיים לתיקיית `blog/`: `[מחשבון התקציב](../tools/tool-budget.html)`, `[מאמר אחר בבלוג](other-slug.html)`.
- לא צריך להוסיף הערת "לא ייעוץ השקעות": התבנית מוסיפה אותה לכל מאמר.
- גוף המאמר: לפחות 150 מילים.

### בדיקה לפני commit
```bash
python3 scripts/check_blog.py                         # כל המאמרים
python3 scripts/check_blog.py _blog/2026-12-28-x.md   # מאמר אחד
```
הסקריפט בודק שדות חובה, ערכי `level`, פורמט `slug` ותאריך, התאמה לשם הקובץ, slug כפול ו-H1 בגוף. בלי תלויות חיצוניות.

תצוגה מקדימה מקומית (לא חובה): `gem install github-pages` ואז `jekyll serve` בתיקיית הריפו.

### תהליך שבועי מומלץ
1. טיוטה חדשה נכתבת ב-branch נפרד (לא ב-`main`), בקובץ `_blog/YYYY-MM-DD-slug.md`.
2. `python3 scripts/check_blog.py` עובר בלי שגיאות.
3. ניל קורא ומאשר, וממזג ל-`main`. GitHub Pages מפרסם תוך דקות.

**לגבי תאריך עתידי:** מאמר עם `date` עתידי לא מתפרסם ולא מופיע באינדקס. אבל GitHub Pages בונה את האתר רק כשיש push ל-`main`, ולכן מאמר כזה יעלה רק ב-push הבא שאחרי התאריך. הדרך הפשוטה: למזג ביום הפרסום עם התאריך של אותו יום.

### עורך בדפדפן (אופציונלי, לא מותקן)
אם בעתיד תרצו לכתוב ולערוך מאמרים בממשק גרפי במקום לערוך קבצים, אפשר להוסיף את [Decap CMS](https://decapcms.org/). הוא עובד ישירות מול הריפו ושומר בדיוק את אותם קבצי Markdown. ההתקנה דורשת תיקיית `admin/` וקובץ הגדרות, וכן חיבור התחברות דרך GitHub (OAuth), למשל דרך שירות חיצוני קטן או Netlify.

## רישיון

© 2026 Neil Kappel. All rights reserved.
