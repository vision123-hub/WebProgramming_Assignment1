require('dotenv').config();

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;

function sendText(response, status, text) {
  response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end(text);
}

function sendJson(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(value));
}

const server = http.createServer((request, response) => {
  if (request.method !== 'GET') {
    sendText(response, 405, 'Method Not Allowed');
    return;
  }

  if (request.url === '/') {
    sendText(response, 200, 'Welcome');
  } else if (request.url === '/time') {
    sendJson(response, 200, { currentTime: new Date().toISOString() });
  } else if (request.url === '/data') {
    const dataPath = path.join(__dirname, 'data.json');
    fs.readFile(dataPath, 'utf8', (error, fileContents) => {
      if (error) {
        sendText(response, 500, 'Could not read data');
        return;
      }

      try {
        const data = JSON.parse(fileContents);
        sendJson(response, 200, data);
      } catch (parseError) {
        sendText(response, 500, 'Invalid JSON data');
      }
    });
  } else {
    sendText(response, 404, 'Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
