const http = require('http');
const port = process.env.PORT || 3000;
const appVersion = process.env.APP_VERSION || 'v1';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<h1>Cats vs Dogs App - CI/CD ${appVersion}</h1>`);
});

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = server;
