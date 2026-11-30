# Mint — website

Marketing site for **Mint**, modern accountancy for dentists.

Static HTML, CSS and vanilla JavaScript. No build step and no package install —
open `index.html` in a browser and it works.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Services & Pricing |
| `learning-centre.html` | Learning Centre |
| `ask-mint.html` | Ask Mint |

Contact, Privacy, Terms and Cookies sit in the footer, as the copy document asks.

## The design

**Direction: _a statement you can finally read._**

The site is set like a well-typeset financial document — ruled lines, numbered
rows, tabular figures, wide margins — but in mint and ivory rather than
corporate navy, so it reads as plain-spoken rather than official. That comes
straight from the brief: bright, text-led, not a traditional accountant and not
a dental practice.

**Structure.** The first screen is type only: the sentence *is* the image. There
is no hero illustration and no left/right split, because Mint's whole promise is
that the words are finally plain. Below it, content is laid out as ledger rows
separated by hairlines rather than as grids of cards — grouping is done with
space first and lines only where a statement would rule one. Sections pause by
flipping ground and type at a hard edge: paper, then ink, then mint.

**Type.** Quicksand — the logotype face — for display, pushed large; IBM Plex
Sans for reading and IBM Plex Mono for labels and figures. The contrast is the
argument: friendly front, rigorous underneath.

**Colour.** Two colours and a ground. Everything else (muted text, rules,
fields) is derived from those by mixing, so no fourth hue ever enters.

| Token | Light | Use |
|---|---|---|
| `--mint` | `#46B79E` | Logotype green, primary actions, the mint ground |
| `--mint-ink` | `#24705F` | Mint as text on paper (5.5:1) |
| `--ink` | `#0E1F2A` | Type, and the inverted ground |
| `--paper` | `#F6F8F7` | The ground |

**No photography and no icon set.** Every mark on the page is type, a rule, or
the brand leaf. Arrows are typographic. This is deliberate — the brief rules out
clinical imagery, founder photos and generic finance stock, and a borrowed icon
library is the fastest way to make a site look like every other site.

**Motion.** Only `transform` and `opacity`, custom ease-out curves, UI under
300ms, nothing animating from `scale(0)`, hover gated to real pointers, and a
press state on every action. Blocks arrive once and stay put. One scroll-driven
sequence — a month's payment dividing — because the protagonist of the story
should be the thing the product actually handles. `prefers-reduced-motion` drops
movement and the pin, and leaves every word readable at rest.

Light and dark themes both ship; the toggle is in the header and is remembered
per browser. The mint ground keeps dark type in both themes, because the ground
itself never darkens.

## Checks run

- Rendered at 1440, 1280 and 390 in light and dark: no console errors, no
  horizontal overflow.
- Scroll sequence verified forwards, in reverse, and on reload mid-sequence.
- `npx impeccable detect` against the running server: clean on all four pages
  except one deliberate flag — `oversized-h1` on the home page, which is the
  full-bleed headline the whole direction rests on.
- Text contrast computed rather than eyeballed; muted tones clear WCAG AA.

## Before this goes live

Deliberate placeholders, not omissions:

- **Pricing** — `services.html` carries a marked placeholder. Needs confirmed
  prices, inclusions, monthly vs annual, VAT treatment, how Xero and other
  software costs are handled, and any setup fee.
- **Legal and trust details** — the footer needs the registered company name,
  registered office, professional/regulatory details and ICAEW wording.
- **Privacy, Terms, Cookies, Contact** — footer links are marked `data-todo`
  and do nothing until those pages exist.
- **The two Learning Centre guides** carry a visible `Draft · pending review`
  badge. They contain tax guidance and need accountant sign-off before
  publication. Remove the `<span class="pending">` from each `<summary>` once
  reviewed.

## Forms

Both forms validate and then show a panel explaining what the live site would
do. Nothing is sent — there is no backend yet, and the panel says so rather than
pretending a message went anywhere.

To wire them up, replace the `data-preview` submit handler in
`assets/js/mint.js` with a POST to your handler. The launch flow from the
content plan is:

1. Form submission
2. Gmail notification to Mint
3. Row appended to the Google Sheet (date, name, email, stage, source, topic,
   question, consent, reply status, needs review, content idea, notes)
4. Mailchimp contact **only** where the marketing opt-in was ticked

The fields already match that sheet. Ask Mint enforces one question per
submission with a 600-character limit.

## Local preview

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Hosting

`.nojekyll` is present so GitHub Pages serves `assets/` as-is. Enable Pages on
`main`, root folder.

GSAP 3.12.5 is vendored into `assets/vendor/` rather than loaded from a CDN, so
the site has no third-party runtime dependency and keeps working offline.
