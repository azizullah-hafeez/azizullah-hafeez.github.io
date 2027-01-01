# Azizullah Hafeez — Website design system
Status: proposed project standard; visual redesign and production publication require owner approval.

## Purpose and tone
A credible, contemporary academic portfolio for a scholar of comparative religion, religious literacy, Islamic studies and research management in Herat. Scholarly evidence is the primary attraction: publications, research interests, teaching, contributions, and clear ways to contact the author. Prefer quiet editorial polish, meaningful typography, intentional space and accessible, lightweight components over decorative or generic AI layouts.

## Identity to preserve
Current palette from `assets/styles/index.css`: deep navy #081724 (primary background/ink), #10283A (secondary dark), warm paper #F4F0E7, #E9E2D4 (subtle surface), gold #C99A3D / #F0C86B (accents); white on dark and ink on light. Test every actual text/background pairing; accents must not be used as low-contrast text. Keep the owner's existing portrait, name, scholarly credentials and links. Do not fabricate achievements or use an unrelated brand's tokens.

## Type and spacing
- Preserve self-hosted Vazirmatn for Persian/Dari and Pashto and RTL UI; preserve existing Noto Naskh Arabic where appropriate to Arabic quotations/content. Retain the established English editorial serif/sans hierarchy; use system fallbacks for English where practical.
- Prefer a 16–18px readable body and 1.6–1.9 line-height (script-dependent), generous paragraph spacing, and no forced Latin-style tracking in Arabic scripts. Navigation labels should be legible, ideally >= 15px at normal viewport. Scholarly titles can wrap; do not truncate citation evidence.
- Use a consistent spacing scale (4, 8, 12, 16, 24, 32, 48, 64px) and comfortable max-width; use `clamp()` judiciously. Aim for an editorial article measure around 65–75 Latin characters, calibrated separately for RTL. Preserve original title language; translations are visibly identified.

## Layout and components
- Desktop: prominent introduction with portrait, concise specialization and one principal action (publications); secondary scholarly IDs, CV and invitation remain easy to find. Bring publication evidence closer to the first viewport without sacrificing character.
- Use one shared navigation, footer, links/buttons, publication rows, article headers, media cards and accessible form patterns. Avoid multiple nested cards, unnecessary gradients, gratuitous animations, duplicate calls to action and ornamental clutter.
- Research pages: original titles with author, year, publication status, venue, DOI/official source. Distinguish conference proceedings, journal articles and planned projects. No invented DOI, indexing or publication claims.
- Articles: prioritize reading; meaningful title, author/source, date, headings, citations, readable images and translations. Preserve source material.
- Responsive behavior: test 320–390px mobile, 768px tablet, 1440px desktop. Use logical CSS properties, wrap long Latin titles/URLs, meaningful focus states, 44px convenient touch targets where practical, and no unintended horizontal scrolling. Support both RTL and LTR at the component level.
- Motion: respect reduced-motion; no auto-playing decorative video. Reserve size for images; use intrinsic dimensions, responsive modern formats and lazy-load below-the-fold assets. Never lazy-load the likely LCP image.

## Accessibility and performance targets
WCAG 2.2 AA is the target, not a certification. Check keyboard navigation, focus not obscured, landmarks/heading hierarchy, meaningful alt or decorative empty alt, contrast (4.5:1 normal text; 3:1 large text and relevant controls), labels, accessible names, 200% zoom/reflow and reduced motion manually as well as automatically. Provide captions/transcripts for meaningful media where available.
Core Web Vitals targets at 75th percentile when real field data exists: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1. Under constrained bandwidth prioritize text and core CSS/JS, cached local fonts, image compression and click-to-load media. Lab results describe measured conditions only. Avoid new runtime libraries unless a demonstrated benefit warrants them.

## Design acceptance
Before merging: 4 language routes and preserved original publication titles; shared component consistency; functioning links and controls; review screenshots before and after; report evidence and unresolved gaps honestly. No production changes, hosting migration, DNS changes, paid dependencies or unapproved publishing.

## Editorial direction — revised pilot for owner review (1 January 2027)
The owner prefers the warmth and editorial segmentation of Sandala.org; borrow only broad layout ideas (white masthead, welcoming heritage palette, strong visual feature, flat full-width content gateways) with original typography and geometric decoration, never its logo, artwork, wording or store. Draw on Ingrid Mattson for evidence-centered publications and academic activities, and Abdul Karim Bakkar for discoverable topic-based writing. Continue the same palette through the full page: white and ivory reading surfaces, warm parchment and gold feature bands, ink/navy text and accents rather than large old-style navy blocks. Preserve the existing site infrastructure, four languages and authentic works. The preview is not authorization to publish.
