# Coursework Sources and Requirements Checklist

Reviewed against the local assignments and available course materials on
2026-12-04.

## Course materials checked

| Source | Location | Requirements and affected work | Status |
| --- | --- | --- | --- |
| Week 11 Friday — React Props lecture | `~/Downloads/WebPro_Week11_Fri_ReactProps_v1.pdf` | Props and reusable components; Week 11_2 ProductCard | PASS |
| Week 12 Monday — React State lecture | `~/Downloads/WebPro_Week12_Mon_ReactState_v3_quizzes.pdf` | State, events, and derived UI; Week 12_1 counter and shopping cart | PASS |
| Week 13 Monday — React Forms lecture | `~/Downloads/WebPro_Week13_Mon_ReactForms_v2.pdf` | Controlled forms and validation; Week 13_1 exercises | PASS |
| Week 13 Friday — React Router lecture | `~/Downloads/WebPro_Week13_Fri_ReactRouter_v2.pdf` | Homework on page 39; routes, links, params, navigation, nested routes; Week 13_2 | PASS |
| Week 13 Friday — React Router StudyGuide | Official class StudyGuide page; its URL was not retained in the available repository/downloads | Exercises 1–4: `Link` vs anchor, two `useParams` values, `navigate(..., { replace: true })`, and placement/purpose of `Outlet`; Week 13_2 | PASS; each has a runnable example or explanation |
| Week 13 Friday — React Router VideoLecture | Official class VideoLecture page; its URL was not retained in the available repository/downloads | Course Catalog challenge and protected-route pattern; Week 13_2 | PASS for the supplied examples; see limitation below |
| Week 13 Friday — React Router SprintQuiz | Official class SprintQuiz page; its URL was not retained in the available repository/downloads | Quiz requirements, if any; Week 13_2 | BLOCKED: only the title/student information was exposed; question content was unavailable |

The StudyGuide, VideoLecture, and SprintQuiz pages were checked in the prior
course-material review. Their exact URLs are not available in the current
workspace or review record, so none are guessed here.

## Assignment verification

| Assignment | Verified requirements | Result |
| --- | --- | --- |
| Week 11_2 — ProductCard | Reusable props-driven cards, product values, stock states, styling, tests, build, and browser render | PASS — 2 tests, production build, and local browser render |
| Week 12_1 — Counter | Increment/decrement/reset, five-entry history, and undo | PASS — browser interactions verified |
| Week 12_1 — Shopping cart | Five products, images, add/remove, quantity changes, cart display, and totals | PASS — browser interactions verified; all five image URLs returned successfully |
| Week 12_2 — Weather Dashboard | City and coordinate search, live temperature/conditions, loading/error states, and mobile layout | PASS — Open-Meteo live result, loading display, invalid-city/coordinate feedback, and mobile layout verified. BLOCKED: the original class provider instruction was not found; the implemented provider choice cannot be confirmed against it. |
| Week 13_1 — Profile editor | Controlled profile form, validation, and preview | PASS — browser verified |
| Week 13_1 — CSS validation | Validation interaction and visible feedback | PASS — browser verified |
| Week 13_1 — Accessible form | Semantic labels, keyboard focus, error summary/field errors, success, and reset | PASS — browser verified |
| Week 13_1 — Character counter | Controlled textarea, 200-character limit, live count, and limit feedback | PASS — browser verified |
| Week 13_1 — Contact form | Name/email/message validation, field errors, exact `Thank you` success, and reset | PASS — browser verified |
| Week 13_1 — Skills checklist | Six skills, live count, maximum three, and exact warning text | PASS — browser verified; fourth choice was rejected |
| Week 13_2 — Router portfolio | Shared layout, Home/About/Projects/Contact, project details, filters in search params, active links, `useParams`, `useNavigate`, nested `Outlet`, protected-route demo, and custom 404 | PASS — production build and browser route/refresh/form checks |
| Week 13_2 — Router practice | StudyGuide Exercises 1–4 and VideoLecture catalog/protected-route examples | PASS for the available tasks. BLOCKED: the catalog requests five courses but supplies only three records; only those three are used to avoid fabricating data. |
| Personal portfolio | React-powered project cards, technology filtering, expandable project notes, responsive layout | PASS — production build and browser interactions verified |

The React Router protected-route page is a local-state teaching example, not
real authentication. The coursework homepage already links to the listed
assignments; its links were checked and left unchanged.

## Build and test notes

- Week 13_2 Vite production build and GitHub Pages publishing script: PASS.
- Personal portfolio esbuild production bundle: PASS.
- Week 11_2 React test suite: 2 tests passed; production build: PASS.
- Browser checks used the local project pages; no React runtime/page errors
  were observed in the tested flows.
- The Week 11_2 dependency installation reported 33 audit findings
  (10 low, 4 moderate, 17 high, 2 critical). Dependencies were not upgraded
  as part of this coursework change.
