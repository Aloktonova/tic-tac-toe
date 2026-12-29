const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

// CI deliberately supplies no production credentials. Importing the serverless
// app must remain safe; protected endpoints should fail closed at request time.
process.env.FIREBASE_SERVICE_ACCOUNT_JSON = '';
process.env.BOT_TOKEN = '';
process.env.WEBHOOK_SECRET = '';

test('serverless API module loads without production secrets', () => {
  const app = require('../api/index.js');
  assert.equal(typeof app, 'function');
});

test('webhook endpoint returns a fail-closed configuration error without a secret', async () => {
  const app = require('../api/index.js');
  const server = http.createServer(app);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/api/webhook`);
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { error: 'Payment webhook is not configured' });
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
