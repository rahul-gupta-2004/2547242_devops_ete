const assert = require('assert');
const server = require('./server');

const req = { url: '/health' };
let statusCode = 0;
let body = '';

const res = {
  writeHead(code) {
    statusCode = code;
  },
  end(chunk) {
    body = chunk;
  }
};

server.emit('request', req, res);
assert.strictEqual(statusCode, 200);
const parsed = JSON.parse(body);
assert.strictEqual(parsed.status, 'ok');
console.log('Unit test passed: /health endpoint returned ok.');
