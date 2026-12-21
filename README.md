# Neil Kappel - אתר תכנון פיננסי

אתר מקצועי לשירותי תכנון פיננסי למשפחות.

## מבנה האתר

```
neil-planning-site-main/
├── index.html           # דף הבית
├── about.html           # אודות ניל
├── knowledge.html       # מרכז ידע
├── resources.html       # מקורות מידע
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
2. עדכנו את `GTM_ID` בקובץ `analytics.js` עם מזהה הקונטיינר מ-Google Tag Manager (ראו "מדידה והמרות" למטה)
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

## רישיון

© 2026 Neil Kappel. All rights reserved.
