# Week 14_2

This folder contains two separate Node.js assignments.

## Assignment 1: Built-in HTTP server

Install and start the server from this folder:

```bash
cd "Week 14_2"
npm install
npm start
```

Open `http://localhost:3000/`. Test `/time`, `/data`, and an unknown route such as `/other`.

The server uses Node's built-in `http` and `fs` modules plus dotenv. The fallback port is 3000.

## Assignment 2: Personal page

The personal page is inside `personal-page/`. Start its separate server on port 3001:

```bash
cd "Week 14_2/personal-page"
npm install
npm start
```

Open `http://localhost:3001/`. The page uses `fetch()` to call `/time` and `/data` on the same Node server. The refresh button reloads both responses.

The personal page is designed for local Node.js use and cannot run backend routes directly on GitHub Pages. For public hosting, deploy the static files separately and deploy the Node server to a Node-compatible host, then configure the frontend API address.
