require('dotenv').config();

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3001;
const publicDirectory = path.join(__dirname, 'public');

function sendText(response, status, text) {
  response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end(text);
}

function sendJson(response, status, value) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
  });
  response.end(JSON.stringify(value));
}

function getContentType(filePath) {
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8';
  if (filePath.endsWith('.js')) return 'text/javascript; charset=utf-8';
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.json')) return 'application/json; charset=utf-8';
  if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) return 'image/jpeg';
  if (filePath.endsWith('.png')) return 'image/png';
  return 'application/octet-stream';
}

const server = http.createServer((request, response) => {
  if (request.method !== 'GET') {
    sendText(response, 405, 'Method Not Allowed');
    return;
  }

  if (request.url === '/time') {
    sendJson(response, 200, { currentTime: new Date().toISOString() });
    return;
  }

  if (request.url === '/data') {
    fs.readFile(path.join(__dirname, 'data.json'), 'utf8', (error, contents) => {
      if (error) {
        sendText(response, 500, 'Could not read data');
        return;
      }
      try {
        sendJson(response, 200, JSON.parse(contents));
      } catch (parseError) {
        sendText(response, 500, 'Invalid JSON data');
      }
    });
    return;
  }

  if (request.url === '/') {
    fs.readFile(path.join(__dirname, 'index.html'), (error, contents) => {
      if (error) {
        sendText(response, 404, 'Not Found');
        return;
      }
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(contents);
    });
    return;
  }

  let requestPath;
  try {
    requestPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch (error) {
    sendText(response, 400, 'Bad Request');
    return;
  }
  if (requestPath.startsWith('/public/')) {
    requestPath = requestPath.slice('/public'.length);
  }
  const filePath = path.resolve(publicDirectory, `.${requestPath}`);
  if (!filePath.startsWith(`${publicDirectory}${path.sep}`)) {
    sendText(response, 404, 'Not Found');
    return;
  }
  fs.readFile(filePath, (error, contents) => {
    if (error) {
      sendText(response, 404, 'Not Found');
      return;
    }
    response.writeHead(200, { 'Content-Type': getContentType(filePath) });
    response.end(contents);
  });
});

server.listen(port, () => {
  console.log(`Personal page running at http://localhost:${port}`);
});
