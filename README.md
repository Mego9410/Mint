# Mint — website

Marketing site for **Mint**, modern accountancy for dentists.

Static HTML, CSS and vanilla JavaScript. No build step, no dependencies — open
`index.html` in a browser and it works.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Services & Pricing |
| `learning-centre.html` | Learning Centre |
| `ask-mint.html` | Ask Mint |

Contact, Privacy, Terms and Cookies live in the footer, as agreed in the copy document.

## Design

Built from the Mint brand sheet and the approved copy deck.

**Colour** — sampled from the logo artwork:

| Token | Light | Use |
|---|---|---|
| `--mint` | `#46B79E` | Logotype green, primary actions |
| `--mint-bright` | `#4FD1BE` | Highlights, accents on dark |
| `--mint-deep` | `#2F8C78` | Green text on light grounds (contrast-safe) |
| `--navy` | `#102238` | Dark bands, footer |
| `--wash` | `#EAF8F5` | Quiet mint bands |

**Type** — Quicksand (display; matches the logotype) and Figtree (body), both from Google Fonts.

**Approach** — bright, text-led, almost no photography, as the copy document asks.
Structure is carried by hairline rules, tick marks and numbered steps rather than
by cards everywhere. There are no stock photos, no dental-chair imagery and no
founder photography; every graphic is CSS or inline SVG.

Dark mode is supported (`prefers-color-scheme` plus a toggle in the header, remembered
per browser). The navy-ground variant in the brand sheet made this an easy fit.

## Before this goes live

These are deliberate placeholders, not omissions:

- **Pricing** — `services.html` has a marked placeholder block. Needs confirmed prices,
  inclusions, monthly vs annual, VAT treatment, Xero/software handling and any setup fee.
- **Legal and trust details** — footer needs the registered company name, registered office,
  professional/regulatory details and ICAEW wording once confirmed.
- **Privacy Policy, Terms, Cookies, Contact** — footer links are marked `data-placeholder`
  and do nothing until those pages exist.
- **The two Learning Centre guides** carry a visible `Draft — pending review` badge. They
  contain tax guidance and need accountant sign-off before publication. Remove the
  `<span class="badge-soon">` from each `<summary>` once reviewed.

## Forms

Both forms (`Get the Free Checklist` and `Ask Mint`) currently validate and then show a
confirmation panel explaining what would happen. Nothing is sent — there is no backend yet.

To wire them up, replace the `data-preview` submit handler in `assets/js/mint.js` with a
POST to your handler. The launch setup from the content plan is:

1. Form submission
2. Gmail notification to Mint
3. Row appended to the Google Sheet (date, name, email, stage, source, topic, question,
   consent, reply status, needs review, content idea, notes)
4. Mailchimp contact **only** where the marketing opt-in box was ticked

The fields already match that sheet. Ask Mint enforces one question per submission with a
600-character limit.

## Local preview

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Hosting

`.nojekyll` is present so GitHub Pages serves the `assets/` directory as-is.
Enable Pages on the default branch, root folder.
