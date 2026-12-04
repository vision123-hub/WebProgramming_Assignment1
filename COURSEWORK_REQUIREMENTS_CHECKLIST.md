# Coursework Sources and Requirements Checklist

Reviewed against the available course materials and live coursework pages on
2026-12-04.

## Course materials checked

The three Router sources linked from page 39 of the lecture PDF were checked
individually. Their exact links and relevant requirements are recorded below.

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
