---
name: website-quality
description: Plan, implement and review changes to Azizullah Hafeez's four-language academic website. Use for every site design, UX, accessibility, SEO, or performance change. Includes the owner-approved design and release gates.
---

# Website quality workflow

Read the project AGENTS.md and DESIGN.md. Their project-specific constraints override generic aesthetic suggestions. This light, original project skill combines relevant principles of Taste, Vercel Web Design Guidelines, Awesome DESIGN.md and Impeccable without vendor hooks, copied brand designs or large asset packs; see tools/quality/README.md for upstream provenance.

1. **Shape**: identify the user audience (academic reader, conference organizer, student, collaborator), primary action, evidence and reading order. Compare existing page with a small number of academically relevant references, then choose a distinct own design. Use the current palette and self-hosted fonts. Document desktop and phone layouts before coding. Defend hierarchy, rhythm, content and real assets, not novelty.
2. **Implement** with shared semantic HTML, CSS logical directions, accessible states and small vanilla JavaScript. Keep original academic titles and localized text, dates and labels. Do not adopt a new framework merely because a vendor skill recommends it.
3. **Review code**: inspect semantic tags, meaningful accessible names/alt/text, keyboard focus, headings, zoom/reflow, touch, labels, RTL/LTR, responsive long text and reduced-motion behavior. Inspect image dimensions, lazy-loading, compression, fonts, cache behavior and unnecessary requests. Read the pinned Vercel guideline if available; translate framework-specific advice to plain HTML/CSS/JS.
4. **Run verification**: use existing Python build/check. Use the approved Playwright dev package or an existing supported browser for actual rendered DOM and screenshots, never bypass access controls. Run local smoke test on four language home, publication and article pages at three viewport sizes; verify real interaction, keyboard, links and media separately. Visual/field checks not run must be identified.
5. **Critique then polish**: list issues by severity (blocking, major, moderate, polish) with file or screen evidence, expected fix, risks and regression test. Prioritize usability, academic trust, speed and accessibility over decoration. Do not give unsupported scores.
6. **Owner gate**: compare with baseline, report measured results and outstanding gaps; offer preview of the affected pages. Stop before publishing, merging, pushing main or changing DNS until owner approves the exact result.
