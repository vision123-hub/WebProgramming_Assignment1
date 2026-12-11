require('dotenv').config();

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;

function sendText(response, status, text) {
  response.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8'
  });
  response.end(text);
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8'
  });
  response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
  if (request.method !== 'GET') {
    sendText(response, 405, 'Method Not Allowed');
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host}`);

  if (url.pathname === '/') {
    sendText(response, 200, 'Welcome to my Node.js server!');
  } else if (url.pathname === '/time') {
    sendJson(response, 200, {
      currentTime: new Date().toISOString()
    });
  } else if (url.pathname === '/data') {
    const dataPath = path.join(__dirname, 'data.json');
    fs.readFile(dataPath, 'utf8', (error, fileContents) => {
      if (error) {
        sendJson(response, 500, {
          error: 'Could not read data file.'
        });
        return;
      }

      try {
        const data = JSON.parse(fileContents);
        sendJson(response, 200, data);
      } catch {
        sendJson(response, 500, {
          error: 'Invalid JSON data.'
        });
      }
    });
  } else {
    sendText(response, 404, 'Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
