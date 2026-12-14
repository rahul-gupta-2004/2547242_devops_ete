const assert = require('assert');
const server = require('./server');

assert.ok(server, 'Server instance should exist');
console.log('Unit test passed: Cats vs Dogs server initialized.');
