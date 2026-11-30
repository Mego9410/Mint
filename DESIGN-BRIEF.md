# Mint — design handoff

**For:** a Claude Code session tasked with art-directing this site properly.
**Status:** a working, technically-sound build exists. It is not well designed. Your job is the design, not the plumbing.

Live: <https://mint-flame-iota.vercel.app/> · Repo: <https://github.com/Mego9410/Mint>

---

## 0. Paste this to start

> Read `DESIGN-BRIEF.md` in full before doing anything. Install the skills in §6.
> Then follow the oil-ui light path: write the six lines in §7 and show me three
> genuinely different first-screen skeletons before you write any code. Do not
> start from the existing design — §2 explains why it fails. Keep every content
> and compliance constraint in §4; they are not negotiable.

---

## 1. The job

Mint is a new accountancy practice for dentists — foundation dentists, new associates, early-career self-employed dentists in the UK. The website has to:

- explain what Mint is, fast;
- make the financial side of dentistry feel less frightening;
- not look like a traditional accountant, and not look like a dental practice;
- drive one primary action: **download the free New Dentist Finance Checklist**;
- offer one controlled secondary action: **Ask Mint**, a one-question form.

The client's own words for the feel: *bright, clear, modern, friendly, useful, calm, professional enough to trust, slightly playful but not silly.* They asked for roughly **70% useful guide / 30% accountancy firm**.

---

## 2. Why the current build still reads as AI — read this carefully

The current version is competent and passes every automated check. It is still generic. Be honest about why, because the failure is subtle and easy to repeat.

**It has one idea, applied uniformly.** The "financial statement" concept (hairline rules, numbered rows, tabular figures) is a reasonable direction, but it became a template the moment it was applied to every section identically. Ledger rows replaced card grids as the new thing-that-happens-nine-times. A direction you can apply mechanically to any section is not a direction; it is a component.

**It has no material.** "Text-led, limited photography" was read as "no visual content at all". The result is sparse, not designed. Great text-led sites still have *stuff* in them: paper, print, a real artefact, a bold graphic device, a texture. This site has one faint leaf watermark and nothing else. There is nothing on any screen you could not generate from a stylesheet in ten minutes.

**The type is large but not composed.** Setting a headline at 106px is scale, not typography. There is no mixed scale within a line, no deliberate ragging, no overlap, no baseline tension, no moment where the type does something only this subject would make it do.

**Whitespace is uniform.** Every section breathes the same amount. There is no density contrast — nothing tight next to something open — so the page has no rhythm, only spacing.

**The colour is timid.** The brand is called *Mint*. Mint appears as an accent, one section ground and a button. A brand with a colour in its name should own that colour far harder than this does.

**The grid never breaks.** Nothing bleeds, overlaps, crosses a boundary or sits off-axis. Everything is inside the same 1240px container with the same gutters. Safe, and therefore anonymous.

**Nothing is recognisable at 10% zoom.** Squint at it: it is grey bands with a green one. There is no silhouette, no signature device, no shape you would recognise again.

**Root cause:** the copy document was transcribed rather than art-directed. The brief is written in careful, corporate, risk-managed language, and the design inherited that register instead of giving it a voice.

**What to take from this:** restraint means keeping the strongest choice and deleting what does not contribute — *not* sanding every decision down to the middle. The current build is the sanded version.

---

## 3. Brand assets — these are fixed

Sampled from the client's own logo artwork (in `Mint_Lead_Magnet_Review_v5.docx`, embedded image).

| Role | Hex | Notes |
|---|---|---|
| Mint (logotype green) | `#46B79E` | The brand colour. Use it far harder than the current build does. |
| Bright mint | `#4FD1BE` | Highlight green, used across the client's documents |
| Mint as text on light | `#24705F` | Passes AA (5.5:1). `#46B79E` does **not** pass as body text. |
| Logo navy | `#102238` | The dark-ground variant in the brand sheet |
| Document navy | `#0B2D4D` | Used as body text colour in the client's docs |
| Mint tints | `#EAF8F5` `#E8FAF7` | Quiet bands |

**Logotype:** "Mint." in a rounded geometric sans, with a leaf replacing the dot on the *i*. Keep the full stop. The brand sheet includes primary, dark-ground, monochrome, reversed and app-icon variants. The current build reconstructs it as **Quicksand 700 with a dotless `ı` (U+0131)** and the leaf absolutely positioned as its dot — that trick works well and scales with the type, so keep it unless you have the real vector.

**Descriptor:** "Modern accountancy for dentists."

**Type in the current build:** Quicksand (display, matches the logotype) + IBM Plex Sans + IBM Plex Mono. The Quicksand choice is defensible because it *is* the logotype face. The Plex pairing is fine but unremarkable — you may replace it. Do not replace it with Inter.

### Brand lines and their jobs (client-specified — each has a different role, they should not compete)

| Line | Job |
|---|---|
| The financial side of dentistry, explained. | Main homepage line |
| What they don't teach you at dental school. | Section heading, **not** the tagline |
| Less confusion. More confidence. | Closing outcome line, use sparingly |
| Modern accountancy for dentists. | Descriptor near logo/footer |

---

## 4. Hard constraints — do not design these away

**Compliance.** Mint is a regulated-adjacent business and the client is explicit about boundaries:

- Learning Centre content and Ask Mint are **general guidance only**, never personal advice.
- Anything depending on someone's income, contract, structure or circumstances must route to an accountant.
- Ask Mint is **one question per submission**. It is not a free advice line.
- Ask Mint must warn against submitting sensitive tax/income details.
- Any money illustration must be labelled an illustration, must not recommend a figure, and must not imply a tax outcome. The current build's payment-split interaction handles this correctly — keep that care.

**Still unconfirmed by the client — must stay as visible placeholders:**

- **Pricing.** No prices are agreed. Do not invent any. Needs: final prices per stage, inclusions, monthly vs annual, VAT treatment, how Xero/software costs are handled, any setup fee.
- **Legal/trust details.** Registered company name, registered office, professional/regulatory details, ICAEW wording.
- **Privacy Policy, Terms, Cookies, Contact pages** do not exist yet.
- **The two Learning Centre guides** contain tax guidance that has **not** had accountant sign-off. They carry a visible `Draft · pending review` badge. Do not remove it.

**Audience positioning.** Main audience is FDs, new associates and early-career dentists. Final-year students are a useful secondary audience but **the site must not feel student-only**.

---

## 5. Structure and content

Navigation: **Home · Services & Pricing · Learning Centre · Ask Mint.** Contact, Privacy, Terms, Cookies live in the footer, not the nav.

**Home** — hero; "what they don't teach you"; survey evidence; the money-split moment; the free checklist + form; services overview (3 stages); Learning Centre teaser; Ask Mint teaser; closing CTA.

**Services** — three stages, each with "this may be right if" and "possible support":
1. **Starting Out** — FDs, new associates, moving into self-employment
2. **Getting Established** — earning associates wanting proper support
3. **Growing** — complex finances; by discussion and subject to capacity

**Learning Centre** — two drafted guides (expenses; the monthly routine), six more in progress.

**Ask Mint** — the one-question form: first name, email, current stage, topic, one question, consent acknowledgement, optional marketing opt-in.

### Real evidence — use it, it is the strongest material on the site

From the client's survey of **105 dental students and early-career dentists**:

- **83.8%** said tax and finance admin was a big or some concern
- **92.4%** wanted help with expenses
- **90.5%** wanted help avoiding tax shock / knowing what to set aside
- **81%** wanted help understanding payslips and NHS deductions

Always cite the sample size. Note the respondents were mainly students and FDs, so it shows the questions are real — not that any service converts.

### The lines worth designing around

These are the client's own "aha" lines. They are better than anything generic:

> "Not all the money in your bank account is yours to spend."
> "Claiming it back does not mean getting it back."
> "Ten minutes a month beats ten hours in January."
> "The dentistry stays the same. The responsibility doesn't."
> "The best accountant in the world can't claim expenses you never tracked."
> "You trained to become a dentist. Not an accountant."

---

## 6. Skills and repos to install

Install these before designing. Commands marked ✅ were read from the repo's own README; ⚠️ came from search and should be checked against the README first.

```bash
# oil-ui — design direction, first-screen skeletons, screenshot refinement   ✅
npx skills add oil-oil/oil-ui

# its companion motion skill                                                 ✅
npx skills add oil-oil/oil-ui --full-depth --skill oil-motion-effect

# Emil Kowalski — animation and interaction craft (Sonner/Vaul author)       ✅
npx skills@latest add emilkowalski/skills
#   or as a plugin:
#   /plugin marketplace add emilkowalski/skills
#   /plugin install emil@emilkowalski

# Impeccable — design vocabulary + a 62-rule deterministic slop detector     ✅
npx impeccable install
#   then in the agent: /impeccable init
#   detector (run against a URL, not files — file scans undercount):
#   npx impeccable detect http://localhost:PORT

# Taste Skill — anti-slop frontend, deals palettes/layouts, has its own checker  ⚠️
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"

# Awwwards MCP — design reference from award-winning sites                   ⚠️
claude mcp add awwwards -- npx -y awwwards-mcp

# dimensional-drawing — Apple-style technical drawings of UI components      ⚠️
#   clone https://github.com/enesozturk/dimensional-drawing, copy skill folders to ~/.claude/skills/

# brand-identity-skill — logo/type/colour from one brief                     ⚠️
#   /plugin marketplace add fatihaydost/brand-identity-skill
#   /plugin install brand-identity
```

**Mint already has a brand**, so `brand-identity-skill` is for extending the system (icons, illustration language, graphic devices), not for inventing a new identity.

**Most valuable here:** `oil-ui` for the direction and skeleton discipline, `Awwwards MCP` for real reference (the current build had none — that is part of why it is safe), and `Impeccable`'s detector as the finish gate.

---

## 7. Process

Follow oil-ui's light path. **Write these six lines before any code**, with concrete choices — a line you cannot answer concretely is the part you have not thought through:

1. **User and task** — who, on what device, doing what. Pick one primary viewport.
2. **Protagonist and main action** — one protagonist and one action per screen; say how the rest degrade.
3. **Baseline and deviation** — what this category's users already expect; then the one place you break it, and the reason *from this product*. No reason, no deviation.
4. **Direction** — one sentence: the first impression and what the whole page orbits.
5. **Type, colour, key visual** — exact families and weights; ground, accent, and what derives from them; and what the key visual actually *is* and where it comes from.
6. **Motion and states** — main-action feedback, one state change, first load; plus empty/loading/error/success.

### Choose the first-screen skeleton before writing any copy

oil-ui's central insight, and the trap the current build fell into: **the left/right split column is the model's default, chosen before the copy is written.** Pick deliberately from: full-bleed image with type over it · single centred object · the screen is the interface · **the text is the image** · full-width headline stacked · grid collage · vertical/diagonal · left-right split (at most one per round, and justify it).

The current build uses *the text is the image*. **Do not reuse it.** Show three genuinely different skeletons and let the client choose.

Compositional boldness is independent of tone. A calm, trustworthy brand can still put one sentence dead centre of an empty screen or run type off the edge. Tone sets volume; skeleton sets structure.

### Then

- Group with **space first**, lines last. Borders only on things you click or type into. Never a bordered block inside a bordered block.
- Motion: `transform` and `opacity` only; custom ease-out curves (built-in easings are too weak); never `ease-in` on UI; nothing animates from `scale(0)`; UI under 300ms; press states on every action; hover gated behind `@media (hover:hover) and (pointer:fine)`; reduced motion drops movement but keeps fades.
- Landing pages need blocks that enter once **and** at least one scroll-driven segment where a protagonist visibly changes. Take the protagonist from the product — here, the money. The current build's payment-split is the one part worth keeping conceptually.

---

## 8. Banned

Named AI tells — from Impeccable's rule set and the client's own "avoid" list:

- Inter for everything · purple-to-blue gradients · cards nested in cards · grey text on coloured backgrounds · rounded-square icon tiles above headings
- **Tracked-caps kicker labels floating above headings.** Fold them into the heading or drop them.
- Generic icon sets used decoratively (Lucide/Heroicons at 24px/2px/round is the default — choose deliberately or use typographic marks instead)
- Warm cream + thin serif + italic accent; everything centred; `rounded-lg` on everything
- Round sample numbers, "Lorem", "Learn more", placeholder names, invented addresses
- 9–12px type or low-contrast thin text used to fake refinement

Client's own avoid list: dentists in clinics, dental-chair/toothpaste imagery, founder-led photography as the main visual style, suits and handshakes, calculator and tax-return stock, corporate navy accountant styling, dense text, overly clever graphics, anything that looks like a student society page.

---

## 9. Acceptance

- Render at 1440, 1024, 768 and 390, in light **and** dark. No console errors, no failed loads, no horizontal overflow.
- `npx impeccable detect <live url>` clean, or every remaining finding deliberate and justified in writing.
- Text contrast **computed**, not eyeballed. AA minimum. Watch derived/mixed tones and both themes — the mint ground must keep dark type in dark mode, or it goes light-on-light.
- Scroll narrative verified forwards, in reverse, and on reload mid-sequence.
- `prefers-reduced-motion`: every word readable at rest, no pin, no scrub.
- Forms validate and state plainly that nothing is sent. Never imply a message was delivered.
- Squint test: recognisable at 10% zoom.

---

## 10. What is in the repo now

Static HTML/CSS/vanilla JS, no build step. `index.html`, `services.html`, `learning-centre.html`, `ask-mint.html`; `assets/css/mint.css` (token system, two-colour), `assets/js/mint.js` (theme, reveals, scroll sequence, forms), `assets/vendor/` (GSAP 3.12.5, vendored so there is no CDN dependency).

**Reusable:** the token architecture, the contrast-checked colour derivations, the logotype reconstruction, the motion rules, the compliance-safe copy, the payment-split concept, the form specs.

**Replace:** the layout system, the section rhythm, the visual language, and the near-total absence of material.

### Forms — not yet wired

Both forms validate then explain what would happen. Launch flow the client specified: submission → Gmail notification to Mint → row appended to a Google Sheet (date, name, email, stage, source, topic, question, consent, reply status, needs review, content idea, notes) → Mailchimp **only** where the marketing opt-in was ticked. Fields already match that sheet. Build so it can move to a CRM later without a rebuild.

---

## 11. Source documents

`Mint_Website_Copy_V4.docx` (structure, copy, visual direction, references) · `Mint_Content_Working_Plan_V7_2.docx` (survey data, checklist, guides, Ask Mint workflow) · `Mint_Lead_Magnet_Review_v5.docx` (the ten lead-magnet concepts, the brand lines, **and the logo artwork**).

Client's reference sites, as inspiration not templates — YOAK (<https://yoak.uk/>) is the closest for layout and energy; Find Joy, Muse Dental, Canaccord Wealth, Freshminds, The Bird Bath, Roseate Villa Bath support tone, warmth and credibility. **Fetch and actually look at YOAK before designing** — the current build never did, which is part of why it is safe.
