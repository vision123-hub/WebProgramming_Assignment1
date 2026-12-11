require('dotenv').config();

const http = require('http');
const handleRequest = require('./routes');

const port = Number(process.env.PORT) || 3000;

const server = http.createServer(handleRequest);

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
