# BEAR application — web version

The cover letter for **BEAR: Measuring Inherited Supply Chain Risk**
(LFX Mentorship, Winter 2027) as a website: the letter reproduced in full,
with margin notes that explain each claim and link to its source — the
BEAR working group, the `bearpipe` prototype, the OpenSSF Scorecard / OSV /
deps.dev material, and the upstream issues and pull requests.

Live: **https://arnavsharma990.github.io/bear-application/**
Repository: **https://github.com/arnavsharma990/bear-application**

The original PDF lives at `assets/bear-application.pdf`. It carries a
**“View letter on the web”** link in its header row pointing at this site.

## Run locally

No build step and no dependencies. Any static server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly also works, though a local server is better
for the relative PDF and dashboard links.

## What is on the page

- **Hero** — the opening of the letter, the five header links from the PDF,
  and **BEAR's motto**: Belonging, Empowerment, Allyship, Representation,
  with the working group's one-line meanings and a link to the charter.
- **1. Motivation & Understanding of BEAR** — the letter text, the three
  questions and where `bearpipe` answers each one, the five design questions
  with the pilot's current stance, the two readings (with DOIs), and the
  claim-ladder caveat about the pilot's 34%.
- **2. Contributions & Evidence of Execution** — the BEAR Working Group
  website (`ossf/wg-bear#90`, closing `#89`) with a preview, the `bearpipe`
  prototype with the pilot numbers, dashboard screenshots, pipeline flow and
  links to the code, dataset, dashboard, report and docs, then the track
  record across Apache NuttX, llm4s, BOMHort and Zulip with every linked
  issue or pull request.
- **3. Technical Approach & 12-Week Plan** — the four phases with dates
  (18 Jan – 9 Apr 2027, week 6 = 26 February), threshold sensitivity, and the
  sample-size planning from pilot variance.
- **4. Availability, Commitment & What Comes After** — availability facts
  and the five commitments after the term.
- **Original PDF** — available from the header, hero, sign-off and footer.

Every link from the PDF is reproduced. Additional links in the margin notes
point at the supporting files in `arnavsharma990/bear-inherited-risk-pipeline`,
`ossf/wg-bear`, `ossf/scorecard`, `deps.dev`, `osv.dev`, Syft and GUAC.

## Design

Minimal, paper-and-ink palette taken from the BEAR Working Group's own site:
paper `#f8f4ed`, ink `#211e1a`, one honey accent (`#8a5620` / `#b06f26`),
sage for small labels, hairline rules, Fraunces for the letter and headings,
Inter for notes and labels. No dark mode, no gradients beyond a faint paper
warmth, no frameworks.

- Single warm light theme; desktop and mobile layouts.
- Sticky section nav with active-section marking (`aria-current`).
- Reading-progress hairline, gentle scroll reveals, disabled under
  `prefers-reduced-motion`.
- Keyboard accessible with a skip link and visible focus rings.
- No console errors; semantic landmarks and headings.

## Files

```text
index.html                     the letter, margin notes and links
styles.css                     all styling (tokens at the top)
app.js                         nav, progress, reveals (progressive enhancement)
assets/
  bear-application.pdf         the letter (with the web link in the header row)
  bear-head.png                official BEAR head logo (from ossf/wg-bear)
  favicon.png                  small favicon
  bear-site-preview.jpg        preview of the proposed BEAR WG website
  pilot-overview.jpg           bearpipe dashboard · Overview
  pilot-explorer.jpg           bearpipe dashboard · Dependency explorer
  pilot-dashboard.html         live copy of the single-file pilot dashboard
  report.html                  generated pilot report (linked from the dashboard)
```

`assets/pilot-dashboard.html`, `assets/report.html`, the dashboard
screenshots and the website preview are copies from
`arnavsharma990/bear-inherited-risk-pipeline` and the
`arnavsharma990/wg-bear` `website/bear-wg-site` branch so the evidence can
be opened without leaving the site.

## Editing

- Letter text lives in the `.letter` blocks in `index.html`. Keep it
  identical to the PDF.
- The palette and radii are CSS custom properties at the top of `styles.css`.
- Section nav targets are the four `section` ids: `#motivation`,
  `#contributions`, `#plan`, `#availability`.

## Deploy

Already published with GitHub Pages from the `master` branch root: pushing
to `master` redeploys. Any other static host works too:

```bash
npx vercel --prod
```

## Credits

- BEAR Working Group logo and palette: [ossf/wg-bear](https://github.com/ossf/wg-bear).
- `bearpipe` prototype and dashboard: [arnavsharma990/bear-inherited-risk-pipeline](https://github.com/arnavsharma990/bear-inherited-risk-pipeline) (Apache-2.0).
- Fonts: Fraunces and Inter via Google Fonts.
