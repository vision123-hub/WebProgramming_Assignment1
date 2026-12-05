# Week 13_2 — React Router Assignments

This folder contains the two Week 13 tasks shown in the original React Router
lecture: Slide 28's Code Challenge and Slide 39's Homework. The app landing page
keeps them separate and links to each route group.

The published `code-challenge/` and `homework/` folders contain separate app
entry pages, so both assignments can be opened directly on GitHub Pages.

## Slide 28 — Code Challenge: 4-Page Portfolio App

Open `/code-challenge/` for the Home, About, Projects, and project-detail
routes. This task uses a shared navigation/footer layout, active `NavLink`
styling, a technology filter built with `useState` and `.filter()`, `useParams`,
`useNavigate(-1)`, and a custom 404.
It does not include the Homework Contact page.

## Slide 39 — Homework: Connect Portfolio to React Router

Open `/homework/` for the portfolio Home, About, Projects, project-detail, and
Contact routes. It uses the project records in `src/data.js`, a shared
navigation/footer layout, and a controlled Contact form that logs a valid
submission in the browser console.

## Source checked

The requirements above were read from slides 28 and 39 in
`~/Downloads/WebPro_Week13_Fri_ReactRouter_v2.pdf` (44 slides). Other lecture
demonstrations and practice pages are not treated as assignments here.

## Run locally

```bash
npm install
npm run start
```

## Build for GitHub Pages

```bash
npm run build
```

The build publishes static files into this assignment folder and creates a
`404.html` fallback. The app uses the repository Pages base path
`/WebProgramming_Assignment1/Week%2013_2/`. The repository-root `404.html`
passes deep links back to this app so BrowserRouter can render them on refresh.

Project thumbnails are copies of screenshots already in the coursework
repository. The About page reuses the sunset photograph from the separate
personal portfolio repository. No verified years-coding value was present, so
the years statistic is shown as unspecified rather than inventing personal
information.
