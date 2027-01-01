# Website quality toolkit (development only)

Approved scope: quality infrastructure on a separate branch. Do not merge/deploy without explicit owner approval. Baseline of Jan 1, 2027: `e8aaa9663eb3b9bb791d5453391f7e2db6a71bcd`. Current site static build and existing checker passed in an isolated clone: 38 generated templates, multilingual variants, 39 validated root pages; generation left no source diff. This is not a browser audit or WCAG certification.

## What is configured, and why

| Tool | Status and safe use |
|---|---|
| Taste Skill | Reviewed [source at commit 033b4aa](https://github.com/Leonxlnx/taste-skill/tree/033b4aa63209158a6a8dd90c8a20bc2e782efbca), MIT, Node 22+ for helpers. Full skill tree is large and includes a stop hook, assets and executable helpers; deliberately use our lean project skill for art direction and critique. No vendor hooks, binaries or asset packs installed. |
| Vercel Web Design Guidelines | [Only targeted skill at commit 18e8440](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines). Local install consists of the two Markdown files; no Vercel service, deployment or JavaScript framework. Upstream original rule snapshot verified SHA-256 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`. For fresh workspaces, see optional setup below; the original reference is not redistributed in this public repo. |
| Awesome DESIGN.md | [Official project](https://github.com/VoltAgent/awesome-design-md), MIT. Reference structure only: the project's own DESIGN.md is original; no external brand cloning or install needed. |
| Playwright CLI | [Microsoft source](https://github.com/microsoft/playwright-cli/tree/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5), Apache-2.0. Exact package @playwright/cli 0.1.27 installed locally with scripts disabled and version verified; official lockfile includes exact dependencies and SHA-512 integrity. This published CLI depends on Playwright 1.67.0-alpha-2026-12-17, so use in development only, no production import. Official headless browser download returned HTTP 403 in the cloud; CLI installed but a full automated browser run is not verified. Existing separate cloud browser is available for manual read-only checks. Prefer a verified installed Chrome/Edge or supported browser on a permitted environment for future QA; do not bypass access restrictions. |
| Impeccable | [Source at commit 9675a05](https://github.com/pbakaus/impeccable/tree/9675a0585dc029209807bc9cf8ae61a3a0999ca2), Apache-2.0. The full tool includes a hook, subagents and engine downloader. We deliberately use manual critique/audit/polish principles in the original project skill; no automatic hook, binary or full installer. |
 
## Reproduce the approved tooling in a fresh checkout
Run in project root on the task branch. The installed packages in a cloud job are temporary unless the environment persists. The project version lock and guidance are durable.

```sh
npm --prefix tools/quality ci --ignore-scripts --no-audit --no-fund
npm --prefix tools/quality run cli:version
```

If a matching browser is unavailable in a permitted development environment, review the package and use the official browser install command, with a suitable writable browser-cache path, only where download is allowed:

```sh
cd tools/quality
npx --no-install playwright install chromium --only-shell
```

Do not treat failed download as a passing test. The CLI package and browser engine are distinct. Do not modify browser security, project credentials or network restrictions to force it.

Vercel's two-file Markdown skill may be copied locally into the ignored project path `.agents/skills/web-design-guidelines/` from the exact reviewed commit above: obtain only the project source, verify commit and guideline hash, review instructions and copy the two Markdown files. No npm installer or executable is needed. Start a fresh coding session so repo-local skills are discoverable; if discovery is unavailable, explicitly read the skill files. The tracked `website-quality` skill works independently of the upstream copy. No external tools are loaded by visitors or committed as runtime dependencies.

## Baseline, verification and preview
Run from root:
```sh
python3 scripts/build.py
python3 scripts/check.py
git status --short
git diff --stat
python3 -m http.server 8765 --bind 127.0.0.1
```
In a separate terminal:
```sh
npm --prefix tools/quality run audit:browser
```

The smoke script examines home, publications and a representative article in 4 languages at 390, 768 and 1440 pixel viewports, restricting navigation and resource requests to loopback. It records screenshot and JSON evidence under ignored `tools/quality/browser-artifacts/` and reports failures/blocked browser startup explicitly. It has been syntax-checked, not fully executed here because browser download failed. Evaluate additional 320px reflow, keyboard tab order, language switching, mobile menu, contrast, screen reader semantics, captions/media and real interactions manually. Use independent accessibility and Lighthouse/DevTools where available; field Core Web Vitals require real field data. A single tool never establishes WCAG or indexing.

## Release safety
Before a substantial change, confirm a backup reference, separate branch, clean baseline. Keep all development artifacts out of deployment. Run existing generated-source validation and record actual before/after UI measurements. No secrets or private information in public repo. Never merge or push main until the owner approves the exact preview; no separate web hosting, paid service, DNS or production config needed.

### Revised editorial pilot check
The owner-selected Sandala / Ingrid Mattson / Abdul Karim Bakkar direction is reflected in four sample pages: home, publications, blog and the learning article. The blog has six overlapping content paths derived from English category metadata, localized into four languages, without changing publication titles, original article categories, or URLs. Run `node tools/quality/check-blog-topics.mjs` to verify category coverage and reset against the current index (isolated logic test, not a browser test). The browser smoke script now covers 48 views (4 locales × 4 pages × 3 viewports). Before merging, visually review the entire homepage to the footer and try each post filter on phone and desktop.

## Whole-site regression audit
After the owner accepted the editorial direction, the shared site stylesheet now covers all public content pages, while approved pilot templates retain their specific layouts. The build supplies a localized skip-to-main link, explicit direction and white browser theme, and cache-versioned assets for legacy standalone routes. Six previously embedded images are preserved byte-for-byte as separate cached assets with intrinsic dimensions. 
Run:
```sh
python3 scripts/build.py
python3 scripts/check.py
python3 tools/quality/check-full-site.py --baseline <locally-available-prior-ref> --json /tmp/site-qa.json
node tools/quality/check-blog-topics.mjs
```
Use a Git ref before the change to verify protected text, academic titles, canonical/hreflang, structured data, form endpoints and inputs, critical files and external origins are unchanged. Omit the baseline option for routine checks without a prior ref. Static audit and real loopback HTTP response tests are not browser visual/interaction testing. Test on installed browsers and record the viewport, locale, visual issues, keyboard movement, filters, and no unintended external requests; do not submit contact/registration requests. Never publish without the owner's final approval.
