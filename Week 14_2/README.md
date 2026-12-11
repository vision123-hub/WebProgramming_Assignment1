# Week 14_2 — Server Systems Lab

An interactive study of Node.js HTTP routing, asynchronous file reads, CommonJS modules, and student grade calculations. The assignment page includes a browser-side Request Lab, editable Grade Studio, and a Practice Workshop that displays the actual source files for all four exercises.

## Project structure

- `index.html`, `style.css`, `app.js` — the responsive, interactive assignment page.
- `server.js` — creates and starts the built-in Node HTTP server.
- `routes.js` — handles HTTP methods and route responses.
- `students.json` — shared five-student demonstration dataset used by `/data`, the grade calculator, and the Grade Studio.
- `grades.js`, `grade-utils.js`, `grades.json` — Node grade calculator, reusable grade functions, and generated output.
- `exercises/` — four independently runnable Node exercises.
- `personal-page/` — the separate Week 14_2 personal-page assignment and its server.

## Install and start the HTTP server

Use Node.js and npm. From this directory:

```bash
npm install
```

Set the server port in the local `.env` file. Start from the example if needed:

```bash
cp .env.example .env
```

Then run:

```bash
npm start
```

The default port is 3000. The server reads `PORT` from `.env`; do not commit `.env`. `.gitignore` excludes `.env` and `node_modules/`.

### Server endpoints

| Method and path | Response |
| --- | --- |
| `GET /` | Plain text welcome message |
| `GET /time` | JSON containing the server's current ISO time |
| `GET /data` | Parsed contents of `students.json` |
| `GET /unknown` | Plain text 404 response |
| `POST /time` | 405 response because this server supports GET routes only |

Query strings do not change route matching: `/time?source=lab` still uses `/time`. The `/data` route calls callback-based `fs.readFile()` and parses the file on each request. A file read or JSON parse failure returns JSON with status 500. The server also answers CORS preflight requests so the published page can call a server running on your own machine when local mode is enabled.

## Use the browser assignment

Open `index.html` directly from GitHub Pages or serve this folder statically. The page has three sections:

1. **Request Lab** simulates the routes in your browser, displays status, body, response headers, duration, and recent request history. The simulated 500 examples are explicitly marked. Choose **Use local server** to send real requests to the address field; GitHub Pages itself never runs this Node server.
2. **Grade Studio** edits names and three scores, validates each row, calculates averages to one decimal, letter grades, class statistics, and grade distribution immediately. It can add/remove rows, restore the sample, and download valid `students.json` or calculated `grades.json`. Browser edits only affect this page and its downloads.
3. **Practice Workshop** explains each exercise, shows the expected output and run command, and loads the corresponding project source file into an expandable code panel. These are source explanations; the browser does not execute the Node scripts.

The initial demonstration data is `Vision Parajuli`, `Rite Moktan`, `Prashna Rai`, `Sabhyata Chettri`, and `Kusum Ale Magar`, in that order. The scores are examples, not real academic records. The grade thresholds are A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60, and F < 60. A grade of D or higher is passing.

## Run the Node grade calculator

From this directory:

```bash
npm run grades
```

The script reads `students.json`, calculates each average and grade using `grade-utils.js`, then writes the actual local `grades.json`. This is separate from the browser Grade Studio: browser edits do not write to the server's files.

## Run the four exercises

Run these commands from this directory:

```bash
npm run exercise:1
npm run exercise:2
npm run exercise:3
npm run exercise:4
```

- **Exercise 1 — Sync vs async reading:** compares `readFileSync()` with callback-based `readFile()` and shows execution order.
- **Exercise 2 — CommonJS modules:** compares named properties added through `exports` with a function assigned to `module.exports`.
- **Exercise 3 — List files:** uses `readdir()` and `stat()` to report regular file sizes without traversing folders such as `node_modules`.
- **Exercise 4 — Safe JSON reading:** handles valid JSON, a missing file, and an intentionally malformed JSON fixture without an uncaught error.

## GitHub Pages and the Node backend

GitHub Pages serves the static HTML, CSS, JavaScript, JSON, and source panels. It cannot execute `server.js`. The published Request Lab therefore starts in a clearly labelled browser simulation. To inspect actual server responses, install dependencies and start Node locally, then enable local mode and use the correct `http://localhost:<PORT>` address. The separate `personal-page/` app also has its own local server and instructions.
