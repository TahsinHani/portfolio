# TASK_TRACKER.md

Status as of **2026-11-20**, HEAD `3f476aa` on `main` ("I have updated few case study images, add another case study"). Working tree clean. `npm run build` succeeds (17 pages).

Only items found in the repo are listed. Items marked **(needs confirmation)** are not recorded anywhere and are the owner's call. Keep this file updated at the end of each work session.

## Completed (present in the repo)

- Eleventy 3 setup, GitHub Pages deploy workflow, README, CLAUDE.md
- Relative-link system (`rel` filter) used across all templates
- Page shell, header (floating pill nav, mobile panel, Resume button), footer ("Back to top"), floating "Say hello" button
- Homepage: hero (animated birds, boat, sticky notes), Selected work folder, Process, About (mood board, facts, roles), Writing, At a glance, Connect (watercolour window), world map with client logos
- All work page
- 9 full case studies in the shared story template: BloodConnect, Keystone Scheduler, Docomate.ai, SumoSum, Akij Insaf, Akij Bakers, SkillCoach AI, Apex AI Studio, IVISATS
- Story template blocks and `story.js` (tabs, stats, progress bar, reveal)
- Reduced-motion handling and no-JS fallbacks in the animated scripts (per header comments)
- Case-study logos on project cards (commit `a5a1154`)
- Onest font removed (commit `2c7d5e7`)
- SumoSum page cover (`sumosum-cover.webp`, 2240×1680) replaced with "Feature Image - SumoSum" (marketing hero above the dashboard); alt text and caption updated (2026-11-22). The project card still uses "Cover Image - SumoSum" (`sumosum.webp` / `-600`)
- Akij Bakers "08 · Responsive design" figure replaced with the staggered four-phone mockup supplied by the owner: `akij-bakers-phones.webp` (1400×905) replaces `akij-bakers-mobile.webp` (deleted); alt text updated (2026-11-22)
- Homepage floating button "My side project" (All About UX), above "Say hello", shown after the About section (2026-11-30)

## In progress / unfinished

| Item | Evidence |
|---|---|
| 6 demo case studies (Ledgerly, Fieldnote, Harbor, Kiosk Kitchen, Tidewater, Atlas Notes) | `demo: true`, ~90 lines each, 2 images each, page says text and images are placeholders. No record of which, if any, will become real studies. **(needs confirmation)** |
| Keystone Scheduler screen data | The page states names, emails and figures in the screens are placeholder data |
| Homepage features only 6 of 9 real studies | SkillCoach AI, Apex AI Studio and IVISATS are not in `featuredWork`. Intentional or not is not recorded. **(needs confirmation)** |
| Map: BAT logo and Apex/Docomate pins | The designer supplied a BAT SVG (an embedded PNG); it could not be copied intact from chat, so the map still uses the Wikimedia `bat.png` until the file is placed in `src/assets/images/clients/`. The unused `apex.svg` and `docomate.svg` were removed on 2026-12-01 (in git history); adding those pins still needs each client's country. FFL Studio ("FFL Studio Barcelona" in the gallery) sits under Bangladesh as asked. **(needs confirmation)** |
| Medium article stats | `STATS` in `writing-feed.js` is 0/0 for both articles, so none are displayed |
| "Artistic Creations: Coming Soon" | Shown in the contact window. The feature behind it is not in the repo |

## Known bugs / mismatches

1. ~~Footer promises Design Mode, which does not exist.~~ Resolved 2026-11-22: `design-mode.js` handles `G` (tokens panel only).
2. No other functional bugs were found by reading the code and building. Nothing was tested in a browser during this audit, so absence of bugs is **not** confirmed.

## Pending: planned hidden features (HIDDEN-FEATURES.md)

Phase 1:
- [~] 1. Designer mode (press `G`): tokens panel built (`design-mode.js` + `design-mode.css`). Grid, inspect and measure layers not built; the owner asked for the tokens layer only
- [ ] 4. Visitor's pin on the map: extend `map-clients.js`
- [ ] 9. Console greeting: small script in `base.njk`
- [ ] 10. Custom 404 page: new `src/404.njk`
- [ ] 11. Print stylesheet: `@media print` in `home.css`

Phase 2:
- [ ] 2. X-ray lens on case-study covers (needs a wireframe image per project)
- [ ] 3. "The ones that didn't make it" (content per project)
- [ ] 5. Click the sun to set it (`hero.js` + night art)
- [ ] 6. Knock on the window (`contact-window.js`, needs hand + sketch art)

Phase 3:
- [ ] 7. Flip the polaroids
- [ ] 8. Peel the "Gentle Reminder"
- [ ] 12. Tab-away title
- [ ] 13. Type "hire" anywhere

Ground rules for every one: nothing essential hidden, a discoverable hint, reduced-motion support, keyboard access with shortcuts off in form fields, paper / watercolour / handwriting style.

## Absent from the repo (gaps, not necessarily tasks)

- No tests, linter or formatter
- No 404 page, sitemap, robots file, canonical tags or `og:image`
- Only `src/assets/images/avatar-96.webp` is used as the favicon (no touch icon or manifest)
- No recorded accessibility audit, cross-browser or device test results, or performance (Lighthouse) results **(needs confirmation of whether these were done)**

## Next-step candidates (suggestions, not decisions)

1. Decide whether Design Mode should later get the grid / inspect / measure layers
2. Decide the fate of the 6 demo case studies (finish, hide from lists, or remove)
3. Decide whether SkillCoach, Apex and IVISATS should be featured on the homepage
4. Start HIDDEN-FEATURES Phase 1 if wanted

## Session log

| Date | Entry |
|---|---|
| 2026-11-20 | Documentation audit. Added PROJECT_CONTEXT.md, TASK_TRACKER.md, DESIGN_SYSTEM.md; CLAUDE.md got a docs index and status pointer. No application files changed. |
| 2026-11-20 | Docomate.ai project card image replaced with the designer's composite (template preview over dashboard, with mascot): `docomate.webp` (1200×1114) and `docomate-600.webp`; card alt text updated. |
| 2026-11-20 | Docomate.ai cover replaced with the designer's composite (dashboard behind the template preview): `docomate-cover.webp` (1920×1440); cover alt text and caption updated. |
| 2026-11-20 | IVISATS project card image replaced with the designer's composite (logo above the homepage hero on desktop and mobile): `ivisats.webp` (1448×1344, native size) and `ivisats-600.webp`; card alt text updated. Cover (`ivisats-cover.webp`) unchanged. |
| 2026-11-20 | IVISATS Decision D image (`ivisats-form.webp`) replaced with the designer's two-part view of the whole enquiry form (3712×2784, native size); width/height, alt text and caption updated. |
| 2026-11-21 | Map, Bangladesh: added BAT Bangladesh (`bat.png`, from Wikimedia Commons, resized to 256px wide), Vivo (`vivo.svg`, Wikimedia Commons) and Shanta Holdings (`shanta-holdings.png`, Wikipedia), plus PMG and FFL Studio as lettered tiles. Map tiles accept an optional `mark` for the letters shown when there is no logo. Bangladesh now has 8 logos. |
| 2026-11-21 | Map, Bangladesh: PMG and FFL Studio now use the designer's SVGs (`pmg.svg`, `ffl-studio.svg`) instead of lettered tiles. Saved `apex.svg` and `docomate.svg` in `src/assets/images/clients/` (not yet on the map). |
| 2026-11-22 | BloodConnect, 06 · From design to launch: removed the "5 reviews behind that rating" stat; the section now shows 500+ downloads and the 4.8 rating. |
| 2026-11-22 | Akij Insaf page cover (`akij-insaf-cover.webp`, 1920×1440) replaced with "Feature Image - Akij Insaf Diagnostic" (desktop homepage beside two mobile screens); cover alt text updated, caption unchanged. Project card (`akij-insaf-card.webp`) unchanged. |
| 2026-11-22 | Design Mode, tokens layer (HIDDEN-FEATURES #1, partial): pressing G opens a panel of the page's design tokens (colour, typefaces, type scale with fluid ranges, spacing, radius, shadow), read live from `:root`; clicking a token copies `var(--name)` (changed the same day: it now copies the plain value, e.g. `#212121`, `24px`, `Outfit`). New `assets/js/shared/design-mode.js` (loaded from `footer.njk`) and `assets/css/design-mode.css` (fetched on first use). Tested in headless Edge on the homepage, a case study and from disk, at 1440px and 390px: G / Esc / Close, focus return, G ignored in form fields, no console errors. |
| 2026-11-22 | Design Mode panel restyled: 8px corner radius, header gaps 16px kicker→title, 8px title→intro, 16px intro→divider. A Figma dark theme was tried and reverted; colours stay the light site tokens. Only `design-mode.css` changed. |
| 2026-11-22 | Cleanup: removed the unused `us-bangla-600.webp` (the At a glance card uses the full-size image; `-600` is only for project cards) and four unused `--w` values in `home.css`. Checked every other image, font, icon, script, stylesheet, colour and front-matter field: all in use. `apex.svg` and `docomate.svg` were kept on purpose (parked until the client countries are confirmed). Computed styles on all 17 pages identical before and after. |
| 2026-11-22 | Hid the six demo case studies (orders 10 to 15: Ledgerly, Fieldnote, Harbor, Kiosk Kitchen, Tidewater, Atlas Notes) with a new `hidden: true` front-matter flag, read in `eleventy.config.js` (hidden files are ignored: no page, not listed, not under More work). Files and images stay in the repo; delete the flag to show one again. A new case study shows as normal. Site now has 9 case study pages. Their 12 images are now unreferenced but kept. |
| 2026-11-30 | Added a floating "My side project" button (All About UX) to the homepage, above "Say hello", shown from the end of About to the contact section (`floatProject` in `index.njk`, `float-cta.njk` / `.js`, `home.css`). A full homepage section was tried first and replaced at the owner's request. |
| 2026-11-30 | Hero copy rewritten (`hero.njk`): eyebrow "Product designer for SaaS and AI products"; headline "I Shape the Unseen / *into* the Usable" ("into" in Satisfy, #36416D, `.hero__hand`; two other headlines were tried and reverted); new intro paragraph (6 years in design, last 3 on UI/UX) with five bold phrases; buttons "See all work" (still links to the homepage Work section) and "Book a 15-min call" (Calendly); blue note label "What I Believe". Checked at 1440px and 375px. |
| 2026-11-30 | Case study order changed: SumoSum 1, Keystone Scheduler 2, Docomate.ai 3, Akij Insaf 4, Akij Bakers 5, BloodConnect 6 (SkillCoach 7, Apex 8, IVISATS 9 unchanged). Homepage `featuredWork` follows the same order. |
| 2026-11-30 | Skills: the label pills on the wide-screen stage no longer shrink below 12px text (they scaled with the stage down to about 10px); height and padding floors 28px / 10px (`skills.css`). Checked at 1024 to 1920px: no pill overlaps a tile or another pill. |
| 2026-11-30 | Accessibility: "Skip to content" now targets `<main id="main">` (was `#work`, which skipped the homepage hero); the homepage, All work and case study `<main>` elements all have `id="main"`. Focus targets with `tabindex="-1"` show no focus ring (`home.css`, `work.css`). "Read case study" links got 4px block padding (27px tall, WCAG 2.5.8) with a matching negative margin, so the layout is unchanged. |
| 2026-11-30 | Homepage meta: title "Tahsin Umme Hani · Product Designer for SaaS and AI Products", new description, og:title, og:description and og:image (`https://tahsinhani.github.io/portfolio/assets/images/og-share.png`). New optional front-matter fields `ogDescription` and `ogImage` in `base.njk`; `<meta name="author">` on every page from `site.author` in `site.json`. **Open:** `src/assets/images/og-share.png` does not exist yet, so share previews have no image until it is added (1200×630 recommended). |
| 2026-11-30 | SEO: schema.org Person structured data (JSON-LD) in the homepage `<head>`: name, alternate name, job title, site URL, email and LinkedIn / Behance / Medium profiles. Turned on by `personSchema: true` in `index.njk`, written in `base.njk` (name and email come from `site.json`). |
| 2026-11-30 | Contact card: Facebook and Instagram removed from `site.social` (LinkedIn, Behance, Medium remain). The email address is underlined like "Download Resume". The mail icon is now a copy icon (`icon("copy")` in `icons.njk`) on its own button: it copies the address and shows a "Copied" bubble after it, announced to screen readers (new `assets/js/shared/copy-email.js`, styles `.cpanel__email` / `.cpanel__copy` / `.cpanel__tip` in `home.css` and `work.css`). The address now opens Gmail compose in a new tab (`mail.google.com/mail/?view=cm&fs=1&to=…`) instead of a mailto link. Clipboard copy itself not tested in the headless browser (needs a real click). |
| 2026-12-01 | Resume replaced: `src/resume/Tahsin_Umme_Hani_UIUX_Designer_Resume.pdf` (from `F:\CV`, 2 pages) is now the only resume in the site; the previous `Resume_Tahsin_Umme_Hani_UIUX_Designer.pdf` was deleted. `site.json` `resume` points to it, so all 23 Resume links (header, homepage, case studies) use it. |
| 2026-12-01 | Mobile/tablet responsive pass, step 1 of 6 (viewport and tokens; scope agreed with the owner: responsive only, no font, copy or visual changes, desktop at 1024px and up unchanged). Viewport meta now has `viewport-fit=cover` (`base.njk`). Every width media query in the CSS converted from px to em with the same values (40em = 640, 48em = 768, 64em = 1024, 75em = 1200, 30em = 480), so breakpoints follow the browser's default font size. Below 1024px `--margin` and `--page-pad` are fluid (`clamp(1.25rem, 0.5rem + 3.5vw, …)`: about 21px at 375, 35px at 768) and never narrower than the safe-area insets; at 1024px and up they stay 2rem / 3rem (`home.css`, `work.css`). Checked with emulated mobile viewports in headless Edge at 320×568, 375×667, 768×1024 (homepage, All work, SumoSum): no horizontal page scroll; at 375×667 headline, intro and both hero buttons are visible. Next steps: header and nav (focus trap, inert background), hero, cards, case study pages, closing section. |
| 2026-12-01 | Mobile (below 640px), owner's request: every page and section title is 32px (homepage hero and all section headings, All work heading, case study title and section headings, contact card title, Skills heading). One `@media (width<40em)` block at the end of `home.css`, `work.css` and `skills.css`; the All work `h1` sizes itself inline with `var(--text-title)`, so the block sets that token on `#allwork-h`. Contact card padding 16px below 640px, 48px from 640px up (was 48px everywhere). Desktop values unchanged (checked at 1440px). Card titles (24px), kickers and stat numbers not changed. Note: the responsive spec suggested a ~42px hero headline on phones; the owner chose 32px. |
| 2026-12-01 | Bug fix, contact card on phones: the resume file name (no spaces) forced the three contact columns wider than the card, so "Hiring a product designer? Email me:", the resume link and the social icons ran past the card's right edge (45px at 300px wide). Below 640px the columns may now shrink and the email address and file name break where needed (`min-width: 0`, `overflow-wrap: anywhere`, end of `home.css` and `work.css`). Checked at 300 and 320px on the homepage and a case study: nothing past the card edge. |
| 2026-12-01 | Header on phones (below 640px, where the ☰ menu shows): the Resume button moved from the pill into the menu panel as its last item, full width and 48px tall (`header.njk`; `.nav__resume { display: none }` in the phone block of `home.css` and `work.css`, replacing its old tighter-padding rule). The pill now holds only the avatar, name and ☰ button. From 640px up the pill keeps its Resume button and the panel is hidden, so only one Resume link shows at a time. Tapping it opens the PDF in a new tab and closes the menu (existing `nav.js` behaviour). Checked at 320 and 375px (homepage, case study) and 640 / 1440px. |
| 2026-12-01 | Hero eyebrow ("Product designer for SaaS and AI products", `.hero__role`) is 12px (0.75rem) below 1024px, owner's request; 16px from 1024px up unchanged (`home.css`). Checked at 375, 768, 1023, 1024 and 1440px. |
| 2026-12-01 | Cleanup: removed the unused `apex.svg` and `docomate.svg` client logos, the Facebook and Instagram icons in `icons.njk` (no longer in `site.json`), and four title selectors that matched nothing in their stylesheet. Kept on purpose: the 12 images and `.cs__demo` style belonging to the six hidden case studies. Styles on all 11 pages match, apart from two homepage elements that also differ between identical runs. |
| 2026-12-01 | Zoomed-out view fixed: the hero followed the window size (`100svh`, `50vw + 100px`), so zooming out stretched it far taller than the 1920px page frame and left a tall empty band under small text. New `--hero-max: 1200px` caps the hero height (`home.css`); 1920 × 1200 matches the painting's 16:10. Measured: unchanged up to 1920×1080 (hero 1052px), 1200px at 2560 and above (was 2065px at 3840 wide). |
| 2026-12-01 | Hero sticky notes: the note on top casts a soft navy-tinted shadow onto the one beneath (`--note-lift` on `.pola` in `home.css`). "What I Believe" carries it by default; when "Focus" comes forward (hover, keyboard focus, tap) the shadow moves to it and the lower note returns to the flat `--shadow`. Uses `:has()`; browsers without it keep the lift on both raised notes. |
| 2026-12-04 | Repo reorganised, no visual or content changes. `home.css` / `work.css` split into parts in `src/styles/` (`shared/`, `home/`, `work/`; order in `bundles.js`) and joined at build time; other stylesheets in `src/styles/standalone/`; scripts grouped into `assets/js/shared|home|case-study/`; project docs moved to `docs/`; added `.editorconfig`, `.gitattributes`, `.nvmrc` (used by the deploy workflow). Built `home.css` and `work.css` match the previous files (ignoring line endings). Not tested in a browser. |
| 2026-12-04 | Removed two unused parts of `work.css` (`work/hero.css`, `work/world-map.css`): no work page has a `.hero` or `.map` element. |
