# Mint — website

Marketing site for **Mint**, modern accountancy for dentists.

Static HTML, CSS and vanilla JavaScript. No build step and no package install.
Serve the folder and it works.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Services & Pricing |
| `learning-centre.html` | Learning Centre (index of guides) |
| `guide-expenses.html` | Guide: what expenses can new dentists claim? |
| `guide-monthly-routine.html` | Guide: the simple monthly finance routine |
| `ask-mint.html` | Ask Mint |
| `404.html` | Not found |

## The design

**Idea: Mint marks up your money the way a good accountant marks up a payslip.**

The home page opens on a printed pay advice that Mint annotates in pen: the
total circled, the unknowns ringed and bracketed. A ruled ledger then sets out
what dental school doesn't teach, each row ticked off. Next comes the survey, with
one dot per person. In a pinned scene, the month's lines tear off the slip and
drop into three pockets. Below it, a payday plan does the arithmetic on the
visitor's own figures and checks the sum in the margin.

`DESIGN.md` has the system: type, colour, motion and research. `REVISIONS.md`
logs every round of work, including eight blind-critic scores and what each one
changed.

- **Type:** Mona Sans (display), Atkinson Hyperlegible Next (text), Martian
  Mono (printed figures), Gochi Hand (the pen), Quicksand (logotype only).
- **Colour:** a pale sage desk, white paper, navy for weight, and mint for the
  signature moments.
- **Paper:** a texture made from "Grey Paper Texture" by Claudio Divizia
  (Motion Array, client licence).
- **Motion:** GSAP (ScrollTrigger, SplitText, DrawSVG) and Lenis, all vendored
  in `assets/vendor/`. Under `prefers-reduced-motion` the pin, the tear and the
  pen animation are off, and every word is readable at rest.

## Editing pages

`index.html` is written by hand. The other pages are generated from its head,
header and footer by the scripts in `_build/`, so a header or footer change only
needs making once:

```
python3 _build/build_pages.py _build/page_services.py
python3 _build/build_pages.py _build/page_ask.py
python3 _build/build_pages.py _build/page_lc.py     # Learning Centre and both guides
python3 _build/build_pages.py _build/page_404.py
```

## Before this goes live

These are deliberate placeholders, not omissions:

- **Pricing:** `services.html` marks every stage price "To confirm".
- **Legal and trust details:** the footer needs the registered company name,
  registered office, professional and regulatory details, and ICAEW wording.
- **Privacy, Terms, Cookies, Contact:** these pages don't exist yet, and the
  footer says so.
- **The two guides** carry a visible "Draft · pending review" badge. They contain
  tax guidance and need accountant sign-off before publication.
- **Canonical and Open Graph URLs** point at the current Vercel address. Update
  them, and `sitemap.xml`, once the domain is confirmed.

## Forms

The checklist and Ask Mint forms validate and then say plainly that nothing has
been sent. There is no backend yet. Ask Mint enforces one question per
submission (600 characters) and warns against sensitive details. The payday
plan is arithmetic only: it uses the visitor's figures and never suggests one.

## Local preview

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Hosting

`.nojekyll` is present, so GitHub Pages serves `assets/` and `_build/` as-is.
Enable Pages on `main`, root folder. Vercel deploys the root folder with no
configuration.
