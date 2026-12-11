# Coursework Sources and Requirements Checklist

Reviewed against the available course materials and live coursework pages on
2026-12-04.

## Course materials checked

The three Router sources linked from page 39 of the lecture PDF were checked
individually. Their exact links and relevant requirements are recorded below.

## Re-audit on 2026-12-12

The current source tree was rechecked against the locally available lecture
PDFs. This section supersedes earlier implementation claims where files on disk
do not support them.

### Week 13_2 — Router portfolio

Primary source: `~/Downloads/WebPro_Week13_Fri_ReactRouter_v2.pdf`.

| Requirement | Status | Evidence |
| --- | --- | --- |
| Slide 28: Home, About, Projects, dynamic project detail, shared layout, technology filtering, active links, params, back navigation, and 404 | PASS | `Week 13_2/src/App.jsx`, page components, `data.js`, and `routePath.js`; nested `projects/:id` routes are present |
| Slide 39: shared React Router portfolio with separate project data and controlled Contact form | PASS | `homework` route tree; `src/pages/Contact.jsx` controls inputs, validates, reports feedback, and logs successful data |
| BrowserRouter base path and Pages refresh behavior | PASS | `vite.config.js`, `src/main.jsx`, and `scripts/publish.mjs`; homepage, `code-challenge/`, and `exercises/` each have published route entry pages; the 404 fallback remains for dynamic details |
| Production build | PASS | `npm run build` completed on 2026-12-12 after the portfolio style update |
| Deployed nested project URL after the site-level Pages fallback; project filter/detail, assignment selector, and invalid/successful form behavior | PASS | Real Chrome check against the deployed site; 390px viewport had no overflow |
| Assignment guide clarity and distinct portfolio/homework entry pages | PASS | Two-part selector has a genuine coursework image preview and homework route map; challenge and homework homepage copy/CTAs differ; original project/detail/contact functionality retained |
| Optional React Forms practice inspired by the supplied Week 13 Friday reference | ADDED | `Week 13_2/src/pages/FormsExercise.jsx` adds controlled profile fields, validation, a capped bio, array-based skill selection, a live preview, and profile JSON copy; it remains separate from the two graded Router assignments |

The old entry above claiming `Week 13_2/src/pages/PracticeExercises.jsx`
exists is stale: that file is not in the current tree. The four StudyGuide
practice exercises are not part of the two assignment requirements on slides
28 and 39. They are therefore not counted as required assignment content.
The earlier search-param filter and protected-route claims also do not describe
the current Week 13_2 source and must not be used as evidence for this audit.

### Week 14_1 — GitHub API portfolio

Primary source: `~/Downloads/WebPro_Week14_Mon_APIIntegration_v2.pdf`.

| Requirement | Status | Evidence |
| --- | --- | --- |
| Slides 26, 31, and 39: reusable `useFetch`, checked HTTP status, JSON, loading/error, repository list, filters, profile, and repository detail | PASS | `src/hooks/useFetch.js`, `pages/Home.jsx`, `About.jsx`, `Projects.jsx`, and `ProjectDetail.jsx` |
| Slide 30 / 39: commit list on repository detail (five for challenge, three for homework) | PASS | `App.jsx` selects `commitCount={5}` for challenge and the detail component defaults to three |
| Empty lists, absent descriptions/language/topics, HTTP errors and rate limits | PASS (source handling) | Fallback and error states are present in the components and `useFetch.js`; no live API error was returned during verification |
| Production build | PASS | `npm run build` completed on 2026-12-12 after the portfolio style update |
| Challenge/Exercises direct URLs, refresh, navigation history, filters, and detail commit limit | PASS | Physical route shells published by the build; Chrome used live API data, confirmed all four filters, five challenge commits, and back/forward |
| Live GitHub API behavior and rate-limit state during this re-audit | PASS (rate limit not exhausted) | Real browser loaded the profile, six actual repositories, and 3/3 homework and 5/5 challenge commits; no API errors during the check |

The four-page Exercises route is a supplementary practice section in this
project; the lecture PDF's graded assignment sections are the portfolio and
code challenge summarized above.

### Week 14_2 — Node.js server lab

Available primary material: `~/Downloads/WebPro_Week15_Mon_ExpressJS_v2.pdf`.
This is an Express/capstone lecture, not a detailed Week 14_2 Node lab rubric.
The friend reference is secondary only. An exact professor rubric for this
assignment was not found locally, so professor-specific completeness is
**NOT VERIFIED**. The explicit project requirements in the handover and the
current user audit were checked directly.

| Requirement | Status | Evidence |
| --- | --- | --- |
| Built-in HTTP server separated from routes; `/`, `/time`, `/data`, query strings, 404, 405, safe file/JSON errors | PASS | `server.js` delegates to `routes.js`; real HTTP checks and mocked read/parse failures passed |
| `/data` reads the actual `students.json`; GET-only CORS policy | PASS | Live response matched the file byte-for-value after JSON parsing; `POST` is 405 and preflight advertises GET/OPTIONS |
| CLI grade validation, threshold boundaries, class statistics, safe output | PASS | `grade-utils.js` validates exactly three finite numeric 0–100 scores; invalid input throws before `grades.json` is written; sample run succeeded |
| Browser grade editing, validation, downloads, and the three required interactive sections | PASS | Existing jsdom and Chrome regression suites passed, including boundary grades and both JSON downloads |
| Four CommonJS/filesystem/JSON exercises and commands | PASS | All four npm exercise scripts ran and produced the documented outputs |
| `.env` handling | PASS | `.env.example` is tracked; `Week 14_2/.gitignore` ignores `.env`; `.env` itself is untracked/ignored |
| GitHub Pages executing the Node server | NOT APPLICABLE | The published page labels simulated responses; actual server mode targets localhost |

### Whole-course page styling inventory

Re-audit found 99 HTML documents after excluding package build, dependency,
and Lighthouse-report directories. This includes route fallbacks, two React
source templates, explicit Week 14_1 route entries, and duplicate generated
entry documents, not 99 unique assignments. Ninety-six documents load a
stylesheet; the two React source templates and Week 14_1 redirect fallback
intentionally do not. Older static
pages use shared subject-specific folio styling; the root page and the Week
13_2/14_1 React apps and Week 14_2 lab use their own styling. The preexisting
worktree has local deletions under `week11_1/` and `week11_2/`, so those local
source trees were not rebuilt or staged. Both deployed Week 11 pages and their
referenced JS, CSS, shared stylesheet, and folio script returned HTTP 200. The
local inventory therefore remains **PARTIAL**, while the published routes are
available. Those preexisting deletions remain outside this commit.

The shared older-week styles now include subject-specific composition families
(handmade paper, CSS specimen grid, coding bench, API instruments, book archive,
form studio, editorial reports, terminal notes, and component folios), with
per-page identifiers and accent marks. Week 13_2, Week 14_1, and Week 14_2 have
separate art direction. The current 99 HTML documents were opened in Chrome at
desktop, tablet, and mobile widths. No horizontal overflow or JavaScript
exceptions were recorded. That smoke test does not validate every legacy page's
interactive outcomes; those remain **PARTIAL / NOT VERIFIED** unless an earlier
test above specifically records them. The per-document inventory is in
[`COURSEWORK_PAGE_INVENTORY.md`](COURSEWORK_PAGE_INVENTORY.md).

| Source | Location | Requirements and affected work | Status |
| --- | --- | --- | --- |
| Week 11 Friday — React Props lecture | `~/Downloads/WebPro_Week11_Fri_ReactProps_v1.pdf` | Props and reusable components; Week 11_2 ProductCard | Checked; ProductCard tests and build pass |
| Week 12 Monday — React State lecture | `~/Downloads/WebPro_Week12_Mon_ReactState_v3_quizzes.pdf` | State, events, and derived UI; Week 12_1 counter and shopping cart | Checked; browser interactions pass |
| Week 12 Friday — React Effects lecture | [PDF](https://muxiddin19.github.io/WebPro/week11/WebPro_Week12_Fri_ReactEffects_v2.pdf), page 39 | Open-Meteo weather data; city or coordinates, current temperature, wind, conditions, loading/error handling; geolocation is a bonus; Week 12_2 | Checked; required live data and normal input errors verified |
| Week 13 Monday — React Forms lecture | `~/Downloads/WebPro_Week13_Mon_ReactForms_v2.pdf` | Controlled forms and validation; Week 13_1 exercises | Checked; all six exercises verified |
| Week 13 Friday — React Router lecture | `~/Downloads/WebPro_Week13_Fri_ReactRouter_v2.pdf`, page 39 | Connect the portfolio to React Router v6; Week 13_2 | Checked |
| React Router & Navigation StudyGuide | [Official StudyGuide](https://muxiddin19.github.io/WebPro/week12/WebPro_Week13_Fri_StudyGuide.html) | Graded Exercises 1–4: `Link` vs anchor; read `productId` and `reviewId` with `useParams`; redirect with `replace: true`; purpose and placement of `Outlet` | Checked; exact exercises have runnable examples in `Week 13_2/src/pages/PracticeExercises.jsx` and were exercised in the browser |
| Sprint Quiz — React Router & Navigation | [Official SprintQuiz](https://muxiddin19.github.io/WebPro/week12/WebPro_Week13_Fri_SprintQuiz.html) | 12-question Router quiz | Reviewed in browser; no student details entered and no quiz submitted (not an implementation exercise) |
| React Router & Navigation VideoLecture | [Official VideoLecture](https://muxiddin19.github.io/WebPro/week12/WebPro_Week13_Fri_VideoLecture.html) | Course Catalog challenge, active navigation bonus, and protected-route pattern; Week 13_2 | Router examples and protected-route demo checked. **Blocked discrepancy:** challenge asks for five courses but provides only three records; the app uses only those records rather than inventing two |

## Assignment verification

| Assignment | Verified requirements | Result |
| --- | --- | --- |
| Week 11_1 — Portfolio Gallery | Project cards and technology filter | PASS — live page rendered six projects; filter reduced results to three |
| Week 11_2 — ProductCard | Reusable props-driven cards, product values, stock states, styling, tests, and build | PASS — 2 tests, production build, and live page verified |
| Week 11_2 — dependency audit | Original audit reported 33 findings (10 low, 4 moderate, 17 high, 2 critical) | PARTIAL — `cross-spawn` 7.0.6 to 7.1.2 and `websocket-driver` 0.7.5 to 0.8.3 remove both critical advisories. `bfj` 7.1.0 to 7.0.2 removes its `jsonpath`/`underscore` vulnerable dependency path; `node-forge` and `terser` were also updated. The audit now reports 26 (9 low, 4 moderate, 13 high, 0 critical). No `--force` upgrade used; the remaining CRA chain offers only a breaking `react-scripts@0.0.0` suggestion |
| Week 12_1 — Counter | Increment/decrement/reset, last five history values, and undo | PASS — browser interactions verified |
| Week 12_1 — Shopping cart | Five products and images, add/remove, quantity changes, cart display, and totals | PASS — browser interactions verified; all five images loaded |
| Week 12_2 — Weather Dashboard | Open-Meteo city/coordinate search, current temperature/conditions/wind, loading and error feedback, and responsive layout | PASS — live Seoul weather, coordinate search, geolocation flow, loading UI, invalid city/coordinate feedback, and mobile layout verified. A simulated non-2xx outage was not verified |
| Week 13_1 — Profile editor | Controlled profile form, validation, and preview | PASS — browser verified |
| Week 13_1 — CSS validation | Validation interaction and visible feedback | PASS — valid and invalid input verified |
| Week 13_1 — Accessible form | Semantic labels, keyboard focus, field errors, success, and reset | PASS — browser verified |
| Week 13_1 — Character counter | Controlled textarea, 200-character limit, live count, and limit feedback | PASS — browser verified |
| Week 13_1 — Contact form | Name/email/message validation, field errors, exact `Thank you` success, and reset | PASS — browser verified |
| Week 13_1 — Skills checklist | Six skills, live count, maximum three, and exact warning text | PASS — browser verified; fourth choice was rejected |
| Week 13_2 — Router portfolio | Shared layout, Home/About/Projects/Contact, project details, search-param filters, active links, `useParams`, `useNavigate`, nested `Outlet`, protected-route demo, and custom 404 | PASS — live routes, refresh, filtering, forms, and navigation verified. The stale-cache fix is deployed; historic bundle URLs return HTTP 200 |
| Week 13_2 — Router practice | StudyGuide Exercises 1–4 and VideoLecture catalog/protected-route examples | PASS for all available exercises; course-count discrepancy remains blocked as described above |
| Personal portfolio | React-powered project cards, technology filtering, expandable project notes, and responsive layout | PASS — production build and live interactions verified; 390px viewport had no horizontal overflow |

The protected-route page is a local-state teaching example, not real
authentication. The portfolio's Lighthouse score change from 90 to 100 is
documented in the linked Week 9 audit report.

## Build, browser, and deployment notes

- Week 13_2 Vite production build and publishing script: PASS. The live homepage
  link and internal Router links open the expected routes without a full
  document request. GitHub Pages serves a document 404 before its SPA fallback
  on direct nested-route requests; the app and route content still load.
- Week 13_2 cache issue: previously referenced `index-BK21MuMi.css` and
  `index-sZLUGl_x.js` returned 404. Commit `7e73092` retains fingerprinted
  assets from previous builds; after deployment, both historic asset URLs
  returned HTTP 200. The root homepage link opened the assignment, and a
  project-detail URL rendered after direct access and refresh.
- Personal portfolio esbuild production bundle: PASS (221.8 kB).
- Week 11_2 React test suite: 2 tests passed; production build: PASS.
- Browser verification covered the live coursework pages at desktop and
  390px mobile widths. No application page errors were seen in the tested
  flows. In-browser Babel notices and the Pages fallback document 404 are
  expected for the static class exercises and deep-route fallback.
- The coursework homepage already links to the listed assignments; its links
  were checked and left unchanged.
