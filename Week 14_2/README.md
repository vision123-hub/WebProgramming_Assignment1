# Week 14_2

This folder contains the Node.js HTTP server assignment, a personal page that
uses the server, a grade calculator, and four Node.js exercises.

## Assignment 1: Node.js HTTP server

From the repository root, install the server dependency and start the server:

```bash
cd "Week 14_2"
npm install
npm start
```

The server uses Node's built-in `http` module and reads `PORT` from `.env`.
The default port is 3000; `.env.example` shows the expected setting.

| URL | Result |
| --- | --- |
| `http://localhost:3000/` | Welcome message |
| `http://localhost:3000/time` | Current server time as JSON |
| `http://localhost:3000/data` | Student records from `students.json` |
| `http://localhost:3000/unknown` | HTTP 404 |

Routing is implemented in `routes.js`; `server.js` creates and starts the HTTP
server. Non-GET requests return HTTP 405. The `/data` route reads and parses
`students.json` on each request. File-read and JSON-parse errors return an HTTP
500 JSON response instead of stopping the server.

## Assignment 2: Personal page

The existing personal page is in `personal-page/`. Start its separate server:

```bash
cd "Week 14_2/personal-page"
npm install
npm start
```

Open `http://localhost:3001/`. The page uses `fetch()` to request the server's
time and data endpoints. Its refresh button reloads both responses.

GitHub Pages hosts static files and cannot run Node.js backend code. Run the
backend locally as shown above, or host it on a Node.js-compatible service and
configure the page to use that server.

## Grade calculator

From the `Week 14_2` directory, calculate each student's average, letter grade,
and passing status and write the results to `grades.json`:

```bash
npm run grades
```

The input data is in `students.json`; the grade rules are in `grade-utils.js`.

## Exercises

Run each command from the `Week 14_2` directory:

<a id="exercise-1"></a>
### Exercise 1: Sync vs async file reading

```bash
npm run exercise:1
```

Reads `students.json` synchronously, then asynchronously to show when the
callback completes.

<a id="exercise-2"></a>
### Exercise 2: `module.exports` vs `exports`

```bash
npm run exercise:2
```

Shows properties added with `exports` and a function exported with
`module.exports`.

<a id="exercise-3"></a>
### Exercise 3: List files with their sizes

```bash
npm run exercise:3
```

Lists regular files in this directory and prints each file's size in bytes.

<a id="exercise-4"></a>
### Exercise 4: Read JSON safely

```bash
npm run exercise:4
```

Checks the valid `students.json`, missing `missing.json`, and intentionally
invalid `broken.json` files, reporting failures without crashing.
