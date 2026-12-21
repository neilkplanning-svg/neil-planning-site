# Neil Kappel - אתר תכנון פיננסי

אתר מקצועי לשירותי תכנון פיננסי למשפחות.

## מבנה האתר

```
neil-planning-site-main/
├── index.html           # דף הבית
├── about.html           # אודות ניל
├── resources.html       # מקורות מידע
├── articles/index.html  # מרכז ידע: אינדקס כל המאמרים (נבנה ע"י Jekyll)
├── _articles/           # מאמרים חדשים ב-Markdown, ראו "מרכז ידע: פורמט מאמר"
├── _layouts/, _includes/, _data/, _config.yml  # תבניות והגדרות Jekyll
├── scripts/check_articles.py # בדיקת פורמט מאמרים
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

## מרכז ידע: פורמט מאמר

כל המאמרים באתר נמצאים במדור אחד, **מרכז ידע**, בכתובת `/articles/`. יש פריט תפריט אחד ("מרכז ידע") ועמוד אינדקס אחד לכל המאמרים, מהחדש לישן, עם סינון לפי רמה ולפי נושא וחיפוש חופשי. אפשר לקשר ישירות לסינון: `articles/?level=beginner&category=family&q=משכנתא`.

האתר מתארח ב-**GitHub Pages**, שבונה אותו אוטומטית עם Jekyll בכל עדכון של `main`. אין שלב build ידני.

### שני סוגי מאמרים, כתובת אחת
| סוג | איפה הקובץ | כתובת באתר |
|---|---|---|
| **מאמר חדש (Markdown)**: הפורמט לכל מאמר חדש | `_articles/YYYY-MM-DD-slug.md` | `/articles/article-<slug>.html` |
| מאמר ישן שנכתב ב-HTML (11 מאמרים) | `articles/article-<name>.html` | `/articles/article-<name>.html` |

שני הסוגים מופיעים יחד באינדקס וב-`sitemap.xml`. במאמרי ה-HTML הישנים יש בראש הקובץ front matter (כותרת, תאריך, תקציר, נושא, רמה, תגיות וזמן קריאה) שמזין את האינדקס. Jekyll מסיר אותו מהדף המפורסם.

### מה נוצר אוטומטית ממאמר Markdown
- דף המאמר (תבנית: `_layouts/article.html`) עם תאריך בעברית, תג רמה, נושא, זמן קריאה, תגיות, הערת "מידע כללי ולא ייעוץ השקעות" בסוף המאמר, כפתורי קביעת שיחה ווואטסאפ, canonical ונתוני SEO (Open Graph ו-Schema.org).
- כרטיס באינדקס `/articles/`.
- רשומה ב-`sitemap.xml`.

### שם הקובץ
`_articles/YYYY-MM-DD-slug.md`, למשל `_articles/2026-12-28-mortgage-basics.md`, שיפורסם ב-`/articles/article-mortgage-basics.html`. התאריך וה-slug בשם הקובץ חייבים להיות זהים לשדות `date` ו-`slug`.

### הפורמט המלא
דוגמה חיה: `_articles/2026-12-21-emergency-fund.md`.

```markdown
---
title: "כותרת המאמר"
date: 2026-12-28
slug: mortgage-basics
summary: "משפט או שניים שמופיעים בכרטיס באינדקס, מתחת לכותרת ובתיאור לגוגל."
category: נדל"ן ומשכנתאות
level: מתחילים
tags: [משכנתא, ריבית]
---

פסקת פתיחה...

## כותרת משנה

טקסט, **הדגשות**, רשימות, טבלאות, ציטוטים (>) וקישורים.
```

| שדה | חובה | כללים |
|---|---|---|
| `title` | כן | בתוך מירכאות כפולות. אם יש מירכאות בכותרת עצמה, השתמשו ב-״ (גרשיים עבריים) |
| `date` | כן | `YYYY-MM-DD`. זה גם תאריך הפרסום |
| `slug` | כן | אנגלית בלבד: אותיות קטנות, ספרות ומקפים (`mortgage-basics`). **בלי** הקידומת `article-`, כי הכתובת מוסיפה אותה לבד. אסור שיתנגש בשם של מאמר קיים (למשל `refinance` תפוס). לא משנים אותו אחרי פרסום |
| `summary` | כן | עד 300 תווים, בתוך מירכאות כפולות |
| `category` | כן | בדיוק אחד מ: `השקעות ושוק ההון` / `נדל"ן ומשכנתאות` / `כלכלת המשפחה` / `מאקרו כלכלה` (מוגדר ב-`_data/article_categories.yml`) |
| `level` | כן | בדיוק אחד מ: `מתחילים` / `בינוני` / `מתקדמים` (מוגדר ב-`_data/article_levels.yml`) |
| `tags` | כן | רשימה בסוגריים מרובעים: `[חיסכון, משכנתא]` |
| `published` | לא | `published: false` משאיר את המאמר כטיוטה בריפו בלי לפרסם אותו |
| `last_modified_at` | לא | `YYYY-MM-DD` של עדכון מהותי. מתעדכן ב-sitemap וב-Schema.org |
| `redirect_from` | לא | כתובת ישנה שצריכה להפנות למאמר (רק אם מאמר עבר כתובת) |

### כללי כתיבה לגוף המאמר
- **לא** לכתוב כותרת `#` (H1): הכותרת מגיעה מ-`title`. מתחילים מ-`##`.
- קישורים פנימיים יחסיים לתיקיית `articles/`: `[מחשבון התקציב](../tools/tool-budget.html)`, `[מאמר אחר](article-refinance.html)`.
- לא צריך להוסיף הערת "לא ייעוץ השקעות": התבנית מוסיפה אותה לכל מאמר.
- גוף המאמר: לפחות 150 מילים.

### בדיקה לפני commit
```bash
python3 scripts/check_articles.py                              # כל המאמרים
python3 scripts/check_articles.py _articles/2026-12-28-x.md    # מאמר אחד
```
הסקריפט בודק שדות חובה, ערכי `level` ו-`category`, פורמט `slug` ותאריך, התאמה לשם הקובץ, slug כפול או תפוס, ו-H1 בגוף. בלי תלויות חיצוניות.

תצוגה מקדימה מקומית (לא חובה): `gem install github-pages` ואז `jekyll serve` בתיקיית הריפו.

### תהליך שבועי מומלץ
1. טיוטה חדשה נכתבת ב-branch נפרד (לא ב-`main`), בקובץ `_articles/YYYY-MM-DD-slug.md`.
2. `python3 scripts/check_articles.py` עובר בלי שגיאות.
3. ניל קורא ומאשר, וממזג ל-`main`. GitHub Pages מפרסם תוך דקות.

**לגבי תאריך עתידי:** מאמר עם `date` עתידי לא מתפרסם ולא מופיע באינדקס. אבל GitHub Pages בונה את האתר רק כשיש push ל-`main`, ולכן מאמר כזה יעלה רק ב-push הבא שאחרי התאריך. הדרך הפשוטה: למזג ביום הפרסום עם התאריך של אותו יום.

### כתובות ישנות והפניות
כתובות שעברו מפנות לכתובת החדשה באמצעות `jekyll-redirect-from`, תוסף שנתמך ב-GitHub Pages. דף ההפניה כולל canonical, meta refresh ו-noindex:
- `/pages/knowledge.html` ← `/articles/`
- `/blog/` ← `/articles/`
- `/blog/emergency-fund.html` ← `/articles/article-emergency-fund.html`

ההפניות מוגדרות בשדה `redirect_from` של דף היעד. אסור לחסום את הכתובות הישנות ב-`robots.txt`, כי גוגל צריך לקרוא אותן כדי לראות את ההפניה.

### עורך בדפדפן (אופציונלי, לא מותקן)
אם בעתיד תרצו לכתוב ולערוך מאמרים בממשק גרפי במקום לערוך קבצים, אפשר להוסיף את [Decap CMS](https://decapcms.org/). הוא עובד ישירות מול הריפו ושומר בדיוק את אותם קבצי Markdown בתיקייה `_articles/`. ההתקנה דורשת תיקיית `admin/` וקובץ הגדרות, וכן חיבור התחברות דרך GitHub (OAuth), למשל דרך שירות חיצוני קטן או Netlify.

## רישיון

© 2026 Neil Kappel. All rights reserved.
