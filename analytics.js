/* ============================================================
   NK PLANNING — GOOGLE TAG MANAGER + CONVERSION EVENTS
   Loaded synchronously in <head> of every page, right after the
   Content-Security-Policy meta. Keep this file dependency-free:
   some pages (e.g. /card/) do not load script.js.

   ► SETUP: GTM_ID below is the site's Tag Manager container ID
     (Tag Manager → Admin → Container ID). To switch containers, change it here.
     While it is still the placeholder, nothing is loaded from
     Google, but dataLayer events are still pushed (handy for
     testing in the browser console:  window.dataLayer ).

   dataLayer events pushed by the site (all carry page_path):
   ┌──────────────────────┬───────────────────────────────────────┐
   │ event                │ when                                  │
   ├──────────────────────┼───────────────────────────────────────┤
   │ book_call_click      │ click on a "קביעת שיחה" calendar link │
   │ whatsapp_click       │ click on any wa.me / WhatsApp link    │
   │ phone_click          │ click on any tel: link                │
   │ email_click          │ click on any mailto: link             │
   │ generate_lead        │ contact form sent successfully        │
   │ calculator_use       │ first use of a calculator per page    │
   │ affiliate_click      │ click on a partner link (data-partner)│
   └──────────────────────┴───────────────────────────────────────┘
   Common parameters: link_url, link_text, click_location
   (header / hero / nav / footer / floating / contact / body).
   ============================================================ */
(function (w, d) {
    'use strict';

    var GTM_ID = 'GTM-54K4VQW6'; // Tag Manager container (Admin → Container ID)

    w.dataLayer = w.dataLayer || [];

    /* ---------- GTM loader (official snippet, unrolled) ---------- */
    if (/^GTM-[A-Z0-9]+$/.test(GTM_ID) && GTM_ID !== 'GTM-XXXXXXX') {
        w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        var first = d.getElementsByTagName('script')[0];
        var s = d.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
        first.parentNode.insertBefore(s, first);
    }

    /* ---------- public helper ---------- */
    function track(eventName, params) {
        var payload = { event: eventName, page_path: w.location.pathname };
        if (params) {
            for (var k in params) {
                if (Object.prototype.hasOwnProperty.call(params, k)) payload[k] = params[k];
            }
        }
        w.dataLayer.push(payload);
    }
    /* Used by script.js (contact form, calculators). */
    w.nkTrack = track;

    /* ---------- where on the page was the click ---------- */
    function clickLocation(el) {
        if (el.closest('.whatsapp-float')) return 'floating';
        if (el.closest('footer')) return 'footer';
        if (el.closest('nav, .nav-links, .mobile-menu')) return 'nav';
        if (el.closest('header')) return 'header';
        if (el.closest('.hero, #hero')) return 'hero';
        if (el.closest('#contact, .contact-section, .contact-form')) return 'contact';
        var section = el.closest('section[id]');
        return section ? section.id : 'body';
    }

    function linkText(el) {
        var t = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
        return t.slice(0, 100);
    }

    /* ---------- click classification ---------- */
    var RULES = [
        { event: 'book_call_click', test: function (h) { return /calendar\.app\.google|calendar\.google\.com|calendly\.com/i.test(h); } },
        { event: 'whatsapp_click',  test: function (h) { return /^https?:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com|web\.whatsapp\.com)/i.test(h) || /^whatsapp:/i.test(h); } },
        { event: 'phone_click',     test: function (h) { return /^tel:/i.test(h); } },
        { event: 'email_click',     test: function (h) { return /^mailto:/i.test(h); } }
    ];

    d.addEventListener('click', function (e) {
        var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) return;

        var href = link.getAttribute('href') || '';
        var common = {
            link_url: href,
            link_text: linkText(link),
            click_location: clickLocation(link)
        };

        // Partner / affiliate links (bookkeeping kept in script.js; GA event here).
        if (link.hasAttribute('data-partner')) {
            common.partner = link.getAttribute('data-partner');
            common.link_type = link.getAttribute('data-link-type') || 'general';
            track('affiliate_click', common);
            return;
        }

        for (var i = 0; i < RULES.length; i++) {
            if (RULES[i].test(href)) {
                track(RULES[i].event, common);
                return;
            }
        }
    }, true);

    /* ---------- calculator usage (pages under /tools/) ----------
       Fired once per page view, on the first real user interaction:
       a click on the calculate button, or editing any input of the
       calculator (several tools recalculate live, without a button).
       Programmatic recalculations on page load are ignored. */
    var calcMatch = w.location.pathname.match(/\/tools\/(?:tool-)?([\w-]+?)(?:\.html)?$/);
    if (calcMatch) {
        var calcName = calcMatch[1];
        var calcSent = false;

        var onCalcInteraction = function (e) {
            if (calcSent || !e.isTrusted) return;
            var t = e.target;
            if (!t || !t.closest) return;
            var isButton = e.type === 'click' && t.closest('.calc-btn');
            var isInput = e.type !== 'click' && t.closest('main input, main select, main textarea');
            if (!isButton && !isInput) return;
            // Ignore the site-wide accessibility widget and other non-calculator UI.
            if (t.closest('header, footer, nav, .a11y-panel, .a11y-toggle')) return;

            calcSent = true;
            track('calculator_use', {
                calculator_name: calcName,
                interaction: isButton ? 'calculate_button' : 'input_change'
            });
        };

        d.addEventListener('click', onCalcInteraction, true);
        d.addEventListener('change', onCalcInteraction, true);
        d.addEventListener('input', onCalcInteraction, true);
    }
})(window, document);
