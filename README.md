# ASTREA SSP website

Static bilingual German/English website for ASTREA Solo Space Program, deployed to [astreassp.de](https://astreassp.de/) using GitHub Pages and Cloudflare.

## Structure

- `index.html`: home and development overview
- `about.html`: program, methodology and professional technical contact
- `projects.html`, `projects/icarus.html`, `projects/joanus.html`: development projects
- `n/karton-test.html`: ICARUS M1 cardboard/fit testing article
- `support/index.html`, `support/hardware.html`, `support/member.html`: Patreon support navigation
- `privacy.html`: public-facing bilingual data-processing information; provider address and live-configuration reviews remain open
- `impressum.html` is intentionally NOT published and NOT linked. A draft is preserved on branch `legal/imprint-draft-2026-10` until a valid address and review are available.
- `assets/site.css`: all page styles; `assets/brand.css` is no longer loaded here but stays for ASTREA WATCH
- `assets/site.js`, `assets/support.js`: shared static UI and DE/EN translations
- `assets/motion.js`: scroll motion (transit, parallax); off with reduced motion
- `assets/fonts/`: self-hosted Roboto subset (OFL); `assets/hero-limb.jpg`, `assets/star.jpg`: generated illustrations, not photographs or observational data
- `scripts/check_site.py`, `tests/browser-smoke.mjs`: static and Chromium QA
- `tools/ticket-retention/`: tested Python **reference utility** for a separate home-hosted Discord bot

No site build step or production Node packages. JavaScript language selection uses localStorage for only `de` / `en`. It defaults to German in German-language browsers.

## Local inspection

```bash
python3 -m http.server 8765
# Visit http://localhost:8765/index.html
```

When using Python's simple server, open physical `.html` files explicitly. Pretty URLs such as `/projects` are resolved by GitHub Pages on the live host, not by this development server.

## Quality checks

```bash
python3 scripts/check_site.py
python3 -m unittest discover -s tools/ticket-retention/tests -v
npm install --no-save --package-lock=false playwright@1.56.1
npx playwright install chromium
python3 -m http.server 8765 &
node tests/browser-smoke.mjs
```

The CI jobs run these checks automatically on pull requests and attach Chromium screenshots. Browser QA verifies the two languages, six screen widths, legal navigation and baseline accessibility. It does not replace manual screen reader/security/legal review.

## Critical release constraints

**The incomplete imprint has been withheld from the deployed website. This does not remove statutory imprint obligations.** With Patreon support offered, a valid service address and any other required provider information are urgent legal outstanding matters. Publication or emailing this portfolio must not be represented as legally cleared.

See `docs/privacy-release-checklist.md` for binding address/contract/minor-business questions, live Cloudflare checks, ticket-bot integration and manual QA. The 90-day transcript retention utility is **not** deployed to the home server through this repository.

Pull requests require a descriptive title and description. Merge only after tests and a deliberate release decision; legal obligations remain independently applicable.
