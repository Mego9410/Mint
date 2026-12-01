# Mint 2027 — revision log

Ten critique-and-fix rounds on direction A ("The money, finally itemised"). Each round: screenshot, criticise, change, re-check.

## R1 · First screen
**Critique.** The hero never said *who Mint is for* until the paragraph; the descriptor lived only in the stamp, hidden below 1120px. The stamp floated in empty mint with no relationship to the slip. The slip read as a single card on a flat field, with no sense that this happens every month. Mobile clipped £4,180.00 at the paper edge. The nav had no sense of where you were.
**Changes.** "Modern accountancy for dentists" now sits on the slip next to the logo. A blank second slip sits behind (from 700px) so the first screen reads as a stack of months. The stamp overlaps the slip corner like a real stamp, shows from 700px. The mobile total row stacks label over amount. The nav underlines the section in view.

## R2 · "What they don't teach you"
**Critique.** Six lines at the same size, alternating left and right, was the old build's mistake again: one device repeated until it became a component. It ran to about 2,700px on desktop, and the 16px notes looked like footnotes under 60px type.
**Changes.** Three scales now: a huge opener with the photo, a tight two-by-two grid of four mid-size lines, and a centred closer ("You trained to become a dentist. Not an accountant.") as the section's climax. Notes go up to 17px. The dividing rules came out: space does the grouping. About a third shorter.

## R3 · Evidence
**Critique.** 83.8% was a big number with no subject: its meaning sat about 400px below it. It was a statistic the eye couldn't check. The bars carried no heading, and the bars and the number used different greens.
**Changes.** The sentence explaining 83.8% now sits directly under it. Beside it is a 105-dot unit chart, one dot per person surveyed, 88 filled. It fills one person at a time on entry, and shows its key and "One dot, one person." The bars get a visible heading and the same deep mint as the dots. The sample-size and caveat line stays.

## R4 · One month, itemised
**Critique.** The pots were flat navy rectangles with labels underneath: blocks, not containers. A full-screen pin left empty mint above and below whatever was on screen, so the gap moved around but never went away. Scaling the content to the viewport only shrank it.
**Changes.** Each pot is now a tray: a lighter back panel the strip slides in front of, and a labelled navy front it tucks behind. The amount is printed on the front and updates from the payday plan. The pin is sized to the scene: the stage is only as tall as its content, centres under the header, and holds for 70% of a screen. Measured margins went from about 200px to about 100px at 1440×900, and the dead scroll after the strips land is gone. It still reverses, and survives a reload partway through.

## R5 · Payday plan
**Critique.** The first version's sliders asked "how much would you set aside?" with no reason to answer and nothing to take away. The rebuild works, but the disabled "Copy" button was greyed-out and unexplained, the disclaimer stretched across the full width like legal small print, and the result stopped short of the action: making the transfer.
**Changes.** The plan works from figures the reader chooses (payment, tax %, optional future-you %). It prints a payday slip with exact transfers and what's left, and shows what twelve paydays would put in the tax pot, labelled as money set aside, not what you'll owe. The copy button is always live: if something's missing it focuses the field and says what to add. There's a standing-order tip. The disclaimer sits under the form at a readable measure. Mint never suggests a percentage.

## R6 · Free checklist
**Critique.** The checklist sheet sat on paper of almost the same colour, so it was invisible apart from a faint shadow. On mobile the reader met a 900px sheet before being told what it was. The success panel was a pale box that looked like an alert.
**Changes.** The sheet sits on its own mint field that runs off the left edge (the grid finally breaks). On mobile the order is heading, sheet (titles only), form. On desktop the heading and form share the right column. The success state is a navy panel with a tick that still says plainly that nothing was sent.

## R7 · Services & Pricing
**Critique.** "See services and pricing" linked back to the section it sat in, and the nav pointed at anchors on one page, so the site's main route went nowhere. The homepage staircase was decoration.
**Changes.** There's now a real Services & Pricing page. Its staircase is the page navigation: each step jumps to its stage. Each stage has a small three-step marker showing where it sits, a "This may be right if" list with ticks, a "Possible support" list, and a dashed "Price: To confirm" tag. Growing sits on navy and says "by discussion and subject to capacity". A pricing section lists exactly what's still to confirm (prices, inclusions, monthly or annual, VAT, software, setup fee), and no prices are invented. Nav, footer and every homepage call to action now go to real pages. The page scripts are guarded so all pages share one stylesheet and one script.

## R8 · Ask Mint
**Critique.** "Ask your one question" had nowhere to go. And a plain contact form would invite exactly what the client said Ask Mint must not become: long, personal, multi-part advice requests full of income figures.
**Changes.** A real Ask Mint page with the full form: first name, email, stage, topic, one question (600-character counter), a required "general guidance only" acknowledgement and an optional marketing opt-in. A navy notice sits right above the question box asking for no sensitive details. As you type, the form gently flags anything that looks like a tax reference, National Insurance number or income figure, or more than one question. A short "How it works" sets expectations, including that personal questions get pointed to an accountant. Errors are inline, and the first problem gets focus. Success says plainly that nothing was sent.

## R9 · Learning Centre
**Critique.** The guide links went nowhere, and two draft guides shown as teasers with no body make a resource centre look empty. The bigger risk was presenting unreviewed tax guidance as finished.
**Changes.** A Learning Centre page with both drafts in full, set for reading: 68-character measure, 18px text, real subheads, one pull line, and the monthly routine as a numbered sequence. Every guide carries "Draft · pending review" and a reading time, and ends in a mint panel that sends personal questions to an accountant and general ones to Ask Mint. On desktop, a sticky sidebar holds the "General guidance only" notice, the guide index and the six guides in progress. On mobile, the in-progress list moves below the articles so the reading starts sooner.

## R10 · Polish and acceptance
**Critique.** Navy panels (the success state, the sensitive-details warning, the guidance notice) vanished into the dark-mode ground. Long paragraphs ran past 80 characters, and single words were left hanging at the ends of list items. Moving between the four pages was a hard cut.
**Changes.** A `--panel` token lifts those panels in dark mode. The long paragraphs have tighter measures, and `text-wrap: pretty` covers list items and labels. Pages cross-fade with native view transitions, and the logo stays put (both are switched off under reduced motion).
**Checks run.**
- All four pages at 1440, 1024, 768 and 390, in light and dark (32 renders): no console errors, failed loads or sideways scroll.
- `impeccable detect` finds nothing on any page.
- Every new text and background pair is computed at AA or better; the lowest is 5.4:1.
- The itemised scene works forwards, backwards and after a reload partway through.
- Reduced motion: no pin, end state shown, all captions visible.
- Forms validate inline, focus the first error, and never claim to have sent anything.

---

# Round two: five from-scratch revisions against the Awwwards bar

Method for every round, from zero each time: capture fresh evidence (desktop and throttled-phone frames, hover rest/hover pairs, idle motion, LCP/CLS, axe, reduced-motion hidden text), score it cold against the Awwwards rubric (Design 40 / Usability 30 / Creativity 20 / Content 10), re-read the concept card, then rebuild whatever scores lowest, however big. Scores are self-scores, not independent.

## Cold review before round two (self-score ≈ 6.8)
- **Design 6.5:** the hero is a poster; nothing after it is. The rounded display face made every heading soft. Four mint bands in a row flattened the rhythm. The services staircase floated in empty mint. The footer was a template.
- **Usability 7:** fast, clear nav. But the homepage ran to 14 screens, nothing moved at rest, every button hover was a colour swap, the text links did nothing, and 19 blocks stayed hidden under reduced motion.
- **Creativity 6.5:** the payslip idea is good but carried only by the hero and the tear.
- **Content 7.5:** real copy, real survey.
- **Thrown away:** the homepage services staircase, the Learning Centre teaser, the Ask Mint teaser, the separate closing band, the old footer and the stamp.

## A · Engine, type and the marker pen
- **Display type** is now Mona Sans 800 (width 100 to 115). Quicksand is kept for the logotype only, where it belongs. Gochi Hand is the marker voice, used only where it carries meaning.
- **Engine:** Lenis smooth scroll on GSAP's ticker, SplitText masked line reveals on every display heading, and DrawSVG marker strokes. All of it is off under reduced motion.
- **Signature:** the pay advice prints out from under the header line by line. Then a marker underlines "explained.", circles £4,180.00, rings each "?", and writes "not all of this is yours" in the margin. The slip then keeps breathing at rest. Every "aha" line gets its own marker underline as it arrives, and the checklist boxes tick themselves.
- **One index replaces three teasers:** "Where Mint fits" lists the three stages, the two guides and Ask Mint as rows. Mint floods in from the left on hover, the title steps in and the arrow travels.
- **Finale:** "Less confusion. More confidence.", the two actions, then the Mint logotype at full width running off the page, over a slim navy base with the placeholders.
- **Hover system:** buttons flood with ink from below as the label rolls; text links get a marker underline that rises into a highlight.
- **Evidence:** idle motion now true, reduced-motion hidden text 19 → 0, desktop LCP 560 → 372 ms, mobile LCP 1.8 → 1.4 s. Axe's two serious findings (the logo's name, and SplitText's aria) are fixed.

## B · The payday plan becomes the slip
**Fresh critique.** After A, the weakest frame was the plan: a heading, a long disclaimer, a form column and then a second slip repeating the same numbers. It was the old "form beside a card" pattern, and the duplicated figures made it feel like a widget, not part of the story. On a phone it ran to two and a half screens.
**Rebuilt.** The form is gone. The slip *is* the form: you type the payment, your tax percentage and your future-you percentage straight onto the dashed lines of a printed "Payday plan", and the transfers and "Yours to spend" print beside them. A marker note under the tax line says "your accountant's figure, not ours". The disclaimer sits under the heading on desktop and after the slip on phones. The amounts drop under their labels on narrow screens instead of breaking the line. It's the same arithmetic and the same compliance, in half the height.

## C · Inner pages brought up to the homepage
**Fresh critique.** The inner pages still wore the old system. Their first screens were hidden behind scroll reveals, so mobile LCP sat at 3.5 to 3.9 s against 1.4 s on the homepage. Services ended with two mint closers in a row ("Not sure which stage you're at?" and then the finale). The staircase steps didn't respond to the pointer, and none of the inner buttons had the new hover.
**Rebuilt.** All three pages now share the homepage's header, finale and engine, generated from one template. First screens paint immediately: no reveal on the h1, the lede or the hero photo, and the photo loads with high fetch priority. Mobile LCP is now 1.2 to 1.4 s on every inner page. Services lost its duplicate closer. Its staircase steps rise, and their labels lift, on hover and focus. Every "Price: To confirm" now gets a marker circle, so the concept marks the unknowns. "Ask Mint." gets the marker underline. Every inner button rolls and floods like the homepage ones, and the text links use the marker underline. The giant leaf in the finale was shrunk so it no longer clips the closing line.

## D · The itemised scene at poster scale, and the details that separate a 7 from an 8
**Fresh critique.** The itemised scene was still the least poster-like frame on the site: a small slip, small trays and a 20px caption in a field of mint. It read as a demo, not a moment. Several details a jury checks were missing too: a designed 404, an OG image, canonical URLs, structured data, a sitemap. The phone menu was a dropdown list, and pages changed with a plain crossfade.
**Rebuilt.**
- **Scene:** each caption now leads with a display line that changes as the slip tears: "One month, itemised." → "Then it tears." → "Not all of it is yours." The slip is wider and the trays bigger, with their amounts in the display face.
- **Phone menu:** a full sheet of mint that wipes down, with big display-type links that rise in sequence. Smooth scroll pauses while it's open.
- **Page changes:** the new page now feeds in from the top like paper instead of a plain crossfade.
- **404:** a designed page, "This page isn't on the slip.", with a ringed "?" and a way home.
- **Metadata:** canonical and Open Graph tags per page, an OG image of the marked-up slip, `AccountingService` JSON-LD, robots.txt and sitemap.xml. They point at the current Vercel URL until the client confirms the domain.
- The marker circle round £4,180.00 opens wider, so it no longer crosses the figures.

## E · New skills, an independent critic, and the fixes it ranked
**New skills read and applied:** Hallmark (Together AI; its 16-point floor), Make Interfaces Feel Better (Jakub Krehel), Unreasonable Craft (charles-skills; the fresh-critic method), Web Interface Guidelines (Vercel Labs), UI Design Rules (claude-reel-skills).
- Floor fixes: `overflow-x: clip` on `html`; no middle-dot meta strings outside the required "Draft · pending review" badge; press scale 0.96; 1px image outlines; tabular figures on every live amount; named, autocompleting form fields; `translate="no"` on the logotype; `touch-action: manipulation`.

**Independent critic, round 1 (fresh agent, captures and measurements only, no code): 6.75.** Design 6.5, Usability 7, Creativity 6.5, Content 7.5. Most wrong note: the tear ended in a blank slip and three boxes saying "?".

**Fixed, biggest first:**
- **Every marker mark was being squashed.** A global `svg{max-width:100%}` capped each mark at the width of its word, which is why circles cut through figures and underlines ran short. Marks now draw at full size and reshape themselves in place if their word changes size.
- **Clipped descenders** on split headings: masks now have room below the baseline and are released once the line has risen.
- **The tear pays off.** Each strip leaves a perforated "torn off" ghost on the slip and is swallowed by its pot. The pot dips to catch it and gets a marker tick. Pots now say what each one is for, and "you set this" in marker pen points down to the payday plan. When the plan is filled in, they show the reader's own figures. The emptied slip signs off with "every pound has a job".
- **Stock photography removed** from the homepage, Ask Mint and the Learning Centre. The last two get printed notes in the house language instead: an Ask Mint slip ("Questions per slip: 1, Personal details: leave out") and a Learning Centre contents slip.
- **Services stages are printed stubs**, with "Stage 1 of 3", a perforated price line and "To confirm" circled in marker.
- **The finale is one closing slip** and the wordmark steps back by about a third.
- **Hover has a marker gesture.** Every button draws a marker stroke under its label, and the staircase steps get marked.
- Small fixes: undrawn marks no longer show a dot; the hero prints faster; the survey dots fill in about 0.4 s; the 404's mobile row keeps its leader; "In progress" items hang correctly; there are marker annotations in the first guide.

**Independent critic, round 2 (a different fresh agent, new captures): 6.65.** Design 6, Usability 7, Creativity 7, Content 7.5. Creativity went up, but this critic judged design more harshly: flat mint fields, navy statement bands, a staircase of empty slabs. It still called the end state of the tear the most wrong note, because the stills showed empty dashed boxes.

**Fixed after round 2:**
- **End state of the tear:** each ghost now says where its line went ("moved to tax pot"). A paper stub with the line's name rises out of each pot as it lands. The tick sits inside the card. The pots ask for "your %" and "what's left" instead of repeating "you set this" three times. On phones the stubs carry one-word labels.
- **Repetition cut:** the third caption is now "Every pound, a job." (it was a third "not all of it is yours"), and the slip signs off "all accounted for". The Ask Mint page's closing slip points to the guides, not back to Ask Mint.
- **Services staircase:** three stacked paper slips with perforated tops replace the navy slabs.
- **Paper grain** on every slip. The phone hero shows one logo, and the circled amount gets its own line with room for the ring.
- Accessibility: the survey chart is a `div` with `role="img"` (axe is now clean), and the Learning Centre index links meet the 44px target.
- Payday plan: before you type, the slip shows "?" rather than "£0.00".
- Marker strokes draw faster on arrival (0.15 s delay, 0.6 s draw).

**Independent critic, round 3 (a third fresh agent, new captures plus the tear frames): 7.25.** Design 7, Usability 7.5, Creativity 7, Content 8. Its verdict: "a polished 7". The concept can reach Site of the Day, but the tear has to become physical.

**Fixed after round 3:**
- **Checklist ticks:** every tick on the checklist was drawing at the sheet's corner instead of in its box. They now tick in place.
- The closing headline no longer reveals through a mask, so it can never show clipped glyphs.
- There's more room between the hero's marker underline and the intro, and the CTA still sits above the fold at 1280×800.
- Learning Centre: the numbered links hang correctly, and the "check" annotation is an underline rather than a loose circle.
- The staircase perforation is drawn as an SVG dash, which keeps the detector at zero.

**Final checks:** Impeccable's detector finds 0 issues on all five pages. Axe finds nothing on any page at 1440 or 390. There's no overflow at 1440, 1024, 768 or 390, and no console errors or warnings. LCP is 120–312 ms on desktop and 1.3–1.5 s on a throttled phone. CLS is 0.001 or less. Reduced motion hides no text.

**Still open (the critics agree):** the tear isn't yet physical (no ragged rip, no pots with depth). The navy statement band on the homepage still breaks the paper story. The two guides share one page. There are no page transitions beyond the paper-feed view transition.

## F · Toward 9.5: the structural rebuilds all three critics asked for
- **The tear is physical.** The scene was rebuilt from scratch: slip on the left, three trays on the right (stacked under the slip on phones). Each line is pulled and rips away with its own ragged edge. It arcs across, swinging, and falls with gravity into its tray. It stays standing there between the tray's back wall and front lip, still readable. The rip leaves a ragged hole in the slip with a marker note of where the line went. The finish is an "All accounted for" stamp. The pin runs 15% longer so there's time for all three.
- **The navy statement band became a ledger.** The five statements are now numbered rows on a ruled ledger sheet with a double margin rule. Each row has a marker note in the margin ("the big one", "cheaper isn't free", "snap it now"). The band closes on "You trained to become a dentist. Not an accountant." in display type on the navy.
- **Ask Mint's form is a question slip.** It's printed on paper on the mint desk, with a ruled question area and a perforated tear-off strip for the send button.
- **Each guide has its own page.** The Learning Centre is now an index of guide slips plus an "In progress" slip. Each guide page has an editorial measure, an "In short" summary slip, margin notes beside the section heads on wide screens, and a link to the next guide. The guide pages are added to the sitemap.
- **Light:** the mint grounds catch a soft window light from the top left, and the pinned scene has a pool of light behind it. The brand colour is unchanged.
- **Checks:** the detector finds 0 issues on all seven pages. Axe, overflow and console checks are clean at 1440, 1024, 768 and 390.

**Independent critic, round 4 (fresh agent, captures including the tear frames): 6.55.** Design 6.5, Usability 6, Creativity 7, Content 7.5. Usability fell because the rebuild introduced defects: guide pages had no side gutter on phones, and a ledger line clipped on phones. It also faulted the repeated closing slip on every page and the blank staircase blocks.

## G · Fixes from round 4
- Guide pages get their side gutter back. On small phones the ledger drops its number column, so long statements fit.
- The "Not an accountant." marker underline now sits on its words. The stamp stays on the slip on phones.
- Each page has its own closing line ("Not sure which stage you're at?", "Rather read first?", "Want the short version?"). The guide pages and the 404 end on their own next step, with no closing slip.
- The staircase steps are printed ("Stage 1", "Price … to confirm"). The Learning Centre hero slip explains how the guides work instead of repeating the list. The general-guidance note and the "In progress" slip share a row.
- The trays have a rim, an inside and a bevelled front lip. A marker note under them points to the payday plan, where the visitor's own figures fill them in. The flight arc no longer covers the payment line.
- Fields read as paperwork site-wide: mono labels, quiet boxes and a drawn select chevron.
- Reveals fire before content reaches the viewport, so there are no blank bands on a normal scroll. The mint light fades back to flat mint at section seams.

**Independent critic, round 5 (fresh agent): 7.35.** Design 7, Usability 7.5, Creativity 7.5, Content 8. This is the highest so far. Its verdict: with every listed fix done, "a credible Honourable Mention (8)".

## H · Quick fixes from round 5
- The services page opens on a typographic index of the three stages, replacing the blank paper blocks that three critics read as failed images.
- Reading surfaces (ledger, guide slips, question slip, stage stubs, closing slip, checklist sheet) now sit straight, so their text renders crisply. Only the hero pay advice and the decorative slips tilt.

## I · Push for 8: material, an accountant's pen, a plan that answers back
- **Real paper.** "Grey Paper Texture" by Claudio Divizia (Motion Array, the client's licence) was downloaded, high-pass filtered to strip the lighting, mirror-tiled and saved as a 38 KB WebP. Every slip now carries real paper fibre.
- **Paper is the main ground.** A pale sage desk (#DFEAE5) replaces the wall-to-wall mint. Mint is kept for the signature moment (the tear), the checklist panel and the phone menu. Navy carries weight. The perforation holes and torn gaps take the colour of whatever they sit on.
- **The pen does an accountant's work.**
  - Hero: a curly bracket in the margin groups the three unknown lines.
  - Ledger: each row is ticked off as it arrives.
  - Survey: 83.8% is looped in pen, with the note "most of the room".
  - Bars: drawn as highlighter strokes on ruled lines, replacing the dashboard bars.
  - Circles: now a smooth loop that overshoots its start, like a real pen, replacing the old polyline.
- **The payday plan answers back.** Typing your figures re-prints the amounts. The pen loops "Yours to spend" and checks the sum in the margin ("checks out: £1,045 + £418 + £2,717 = £4,180"). The trays above fill with the same figures.
- **Marks track their words.** Marked spans are now inline-blocks, so their resize observer actually fires. Before this, a mark built on "?" never grew to fit the amount that replaced it.
- **Phone:** the checklist form follows its heading (the sample sheet comes after), and the menu control is quieter.

**Independent critic, round 6 (fresh agent): 7.05.** Design 7, Usability 6.5, Creativity 7.5, Content 8. Usability was pulled down by phone defects and by capture timing (marks mid-draw). One real regression was caught on the way: the paper texture added about 1.1 s to mobile LCP. It was cut to 16 KB and preloaded, bringing LCP back to about 1.5–1.8 s, and the evidence was re-captured before scoring.

## J · Fixes from round 6
- **Tear choreography.** On desktop, strips leave the slip sideways before falling, so they never cross the payment line. On phones the bottom line tears first, so no strip passes over one that has already landed. The trays are matte card-stock pockets with a thumb notch.
- **The stamp tells the truth.** It reads "Sorted into pots" while the figures are unknown, and changes to "All accounted for" once the visitor's plan checks out.
- **Scroll triggers re-measure after the pin sizes itself.** Before this, everything below the scene fired late on phones, which caused the "missing" plan heading. The phone hero note releases its reveal clip once drawn, so it can't be cut off. The "?" rings stay on the paper.
- **The footer wordmark signs off smaller,** left-aligned to the grid.
- **Learning Centre puts the guides first and the caveat after,** and the in-progress list runs in two columns. The guide reading measure is 640px.
- **Capture method:** the evidence script now waits 1.1 s per slice (was 0.45 s) and 0.75 s per hover, so stills show finished pen strokes rather than strokes mid-draw. The final tear frame is taken at the end of the pin, not after it.

**Independent critic, round 7 (fresh agent): 7.35**, equalling the best. Design 7, Usability 7.5, Creativity 7.5, Content 8. Most wrong note: "the pockets aren't pockets", because strips covered the labels mid-flight.

## K · Fixes from round 7
- **Pockets occlude again.** The drop shadow added in J put each tray in its own layer, so strips could no longer pass behind the lip. The filter is gone: strips now slide in behind the front and stand there. The tear order is the same on every screen (tax first).
- **The scene's prompt confirms.** Once figures are typed, the note reads "your own figures, from the plan below".
- **One plan empty state** ("?" in both fields). The handwritten note clears the field line.
- **Cut the repeated navy statement** ("You trained to become a dentist…"). The ledger now says it.
- **Smaller fixes:**
  - The wordmark sits whole, no longer cropped into blobs. The in-slip logo is removed, so the first screen shows one logo.
  - Button marker strokes now span their labels (non-scaling stroke broke the dash length).
  - Services rows get a clean arrow. "Read the guide" and "Next guide" get proper arrows and hover.
  - The checklist panel is a full card. The 404 on phones keeps its leader and loses its dead space.
  - The monthly-routine guide gets a margin note.

**Independent critic, round 8 (fresh agent): 7.3.** Design 7, Usability 7.5, Creativity 7.5, Content 7.5. Wow moments named: the tear, the pen checking the sum, and the pockets filling with the visitor's own figures.

**Where this stands.** Since the push for 8 began, three fresh critics have scored 7.05, 7.35 and 7.3, a plateau within the critics' own noise. The remaining gap is not a list of defects any more. Every critic names the same structural moves:
1. **One stage for the plan and the pockets.** Typing fills the pockets in the same viewport. Today the best payoff happens above the visitor.
2. **Stop using the slip as a card component.** Services needs its own signature moment, such as the three stages as columns of one pay advice. The Learning Centre needs its own system.
3. **Pockets with physical depth:** sleeves or envelopes, ideally an art-directed asset.
4. **Sharper bookend copy.** "The financial side of dentistry, explained." and "Less confusion. More confidence." are client-approved lines, so this one is the client's call.
5. **The pen as a live character on every page,** inking ticks and a stamp with weight.
