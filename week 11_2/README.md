# Week 11_2 — React Components and Props

This existing React project keeps the ProductCard code challenge and includes
the Week 11 Friday Course Catalog and Study Guide exercises 1–3 in the same app.
The catalog uses the three course records and required/elective badges from the
professor's VideoLecture. The practice sections demonstrate a defaulted
ProfileCard avatar, a keyed notification list, and a reusable Card using
`props.children`.

## Run locally

```bash
npm install
npm start
```

## Test and build

```bash
npm test -- --watchAll=false
npm run build
```

`src/ProductCard.js` contains the original reusable product component.
`src/CourseCard.js` and `src/CourseCatalog.js` implement the VideoLecture
challenge. `src/ProfileCard.js`, `src/NotificationList.js`, and `src/Card.js`
support the three Friday Study Guide exercises. `src/App.js` links all sections
without removing the existing ProductCard example.
