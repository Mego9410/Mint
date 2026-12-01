# Mint — design system (2027 pass)

## Research: what we adopted and why
- **awwwards + jury skills** (juliobsz/skills): the method and the bar. Awwwards weights (Design 40, Usability 30, Creativity 20, Content 10), "every static frame is a poster", one signature moment, continuous motion between states, primary targets answer in the concept's motion verb, the concept keeps breathing at rest.
- **GSAP 3.15 (all plugins free since Webflow, 2025)**: ScrollTrigger, SplitText (accessible line masks), DrawSVG (marker strokes). Vendored, no CDN.
- **Lenis 1.3**: smooth scroll on one clock with GSAP's ticker; off under reduced motion.
- **greensock/gsap-skills**: performance and ScrollTrigger rules (transform/opacity only, one ticker, invalidate on refresh).
- **Emil Kowalski skills, oil-ui, Impeccable, Taste**: motion craft, skeleton discipline, the slop detector as the finish gate.
- Considered and rejected: WebGL hero (the awwwards skill itself says a service landing page earns craft in type, layout and motion, not GL theatre); Paper Shaders (licence restrictions, and a mesh gradient is exactly the AI tell this brand must avoid); a loader (nothing to load).

## Concept card
- **Idea:** Mint marks up your money the way a good accountant marks up a payslip.
- **Metaphor:** a payslip on the desk, and an accountant's marker pen.
- **Signature:** the pay advice prints out from under the header, then a mint marker circles the total and writes "not all of this is yours" in the margin. Further down, the same slip tears into three pots and becomes your payday plan.
- **Emotion (first 3 seconds):** relief. Someone is finally explaining it.
- **Motion verb:** print, mark, tear. Paper feeds and settles; the pen draws; strips tear.
- **Screenshot:** the marked-up payslip on full mint.

## System
- **Palette:** ground mint `#46B79E` · ink navy `#102238` · paper `#F7FBF9` · marker on paper `#1E7A66` · marker on navy `#4FD1BE` · curtain navy. White never sits on mint (2.5:1).
- **Type:** Mona Sans 700–800 (display; width 100–115 for figures), Atkinson Hyperlegible Next (text), Martian Mono (anything printed), Gochi Hand (marker annotations only, always carrying real information), Quicksand (logotype only).
- **Hover, one per role:** buttons: the label rolls and the fill floods up like ink; text links: a marker underline draws; nav: marker underline, current page keeps it; index rows: mint floods from the left, arrow travels.
- **Idle:** the hero slip breathes (±0.3°, slow), on the one clock, paused off screen, off under reduced motion.
- **Reduced motion:** no smooth scroll, no split, no scrub, no pin; every mark drawn, every line visible.
