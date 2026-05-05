const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); // true = query object ban jata hai

  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  res.writeHead(200, { 'Content-Type': 'application/json' });

  res.end(JSON.stringify({
    path: pathname,
    query: query
  }));
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

