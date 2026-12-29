# Rantau Travel — outbound travel landing page

Live: https://maminruddinyahaya27.github.io/rantau-travel/

A single page mockup for a fictional Malaysian outbound travel company (Kuala Lumpur).
Everything on the page is sample content: brand, licence number, prices, reviews,
photos and contact details are invented for the design.

## View it

```
cd ~/rantau-landing && python3 -m http.server 3014 --bind 0.0.0.0
```

Then open `http://<this-machine>:3014/`.

## Files

- `index.html` — the landing page (dark night flight hero with a boarding pass device, numbers strip, tagline reveal, destination cards, what we handle, founder note, how it works, reviews, FAQ, plan form, closing band, footer)
- `ads.md` — owner voice ad copy set (Meta, Google Search, TikTok script, WhatsApp broadcast)
- `privacy.html`, `terms.html`, `404.html` — legal and error pages
- `assets/css/site.css` — tokens, type styles, layout, motion
- `assets/js/site.js` — mobile menu, IntersectionObserver reveals, word by word tagline, scroll spy, form validation, destination preselect
- `assets/fonts/` — Poppins 400/500/600/700 (latin woff2) plus OFL licence
- `assets/img/` — WebP photos (Pexels) and the 1200x630 OG cover
- `shots/` — 1440 and 390 screenshots

## Concept

Brand: **Rantau** (Malay for abroad). Sibling brand to Jom Jalan but a genuinely new
concept: dark night flight theme (`#131209`), sunrise coral accent (`#FF6B4A`), Poppins,
centered editorial hero with a panoramic Cappadocia photo and a cream boarding pass
(KUL to IST) floating over it, 16px card radius and pill buttons, coral closing band.
Layout type A, long enough to argue the offer, with an owner voice founder letter.

Primary CTA everywhere: **"Plan my trip abroad"**, which scrolls to the three field form
(name, mobile, destination). Sample prices from RM 1,980 to RM 7,480 per person on twin
share with flights from Kuala Lumpur included.

## Checkers (all exit 0)

- `cta_analyzer.py` 75/100, 5 CTAs, all "Plan my trip abroad", above the fold present
- `conversion_checklist.py` 79%, gate checks pass (logos, badges and risk reversal are
  advisory only; no invented guarantees on a services page)
- `page_speed_estimator.py` 100/100, 42.9 KB HTML, LCP ~1.9s, CLS ~0.0
- Hyphen scan of visible text: clean. One H1. Every image has alt text.
