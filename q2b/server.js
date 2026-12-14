const http = require('http');

const port = process.env.PORT || 3000;
const releaseStage = process.env.RELEASE_STAGE || 'q2b-canary';

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', stage: releaseStage }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<h1>Cats vs Dogs App - Stage: ${releaseStage}</h1>`);
});

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Server running on port ${port} (${releaseStage})`);
  });
}

module.exports = server;
