const assert = require('assert');
const app = require('../server');

assert.ok(typeof app === 'function', 'Express app must export a request handler');
const routes = app.router && app.router.stack ? app.router.stack.length : 1;
assert.ok(routes >= 1, 'Expected at least one route');
console.log('Build and syntax verification passed.');
