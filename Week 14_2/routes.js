const fs = require('fs');
const path = require('path');

function sendText(response, statusCode, text) {
  response.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Expose-Headers': '*',
    ...(statusCode === 405 ? { Allow: 'GET, OPTIONS' } : {})
  });
  response.end(text);
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Expose-Headers': '*'
  });
  response.end(JSON.stringify(data));
}

function handleRequest(request, response) {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    response.end();
    return;
  }

  if (request.method !== 'GET') {
    sendText(response, 405, 'Method Not Allowed');
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

  if (url.pathname === '/') {
    sendText(response, 200, 'Welcome to my Node.js server!');
    return;
  }

  if (url.pathname === '/time') {
    sendJson(response, 200, {
      currentTime: new Date().toISOString()
    });
    return;
  }

  if (url.pathname === '/data') {
    const studentsPath = path.join(__dirname, 'students.json');
    fs.readFile(studentsPath, 'utf8', (error, fileContents) => {
      if (error) {
        sendJson(response, 500, { error: 'Could not read students data.' });
        return;
      }

      try {
        sendJson(response, 200, JSON.parse(fileContents));
      } catch {
        sendJson(response, 500, { error: 'Invalid students JSON data.' });
      }
    });
    return;
  }

  sendText(response, 404, 'Not Found');
}

module.exports = handleRequest;
