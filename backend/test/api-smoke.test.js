const test = require('node:test');
const assert = require('node:assert/strict');

// CI deliberately supplies no production credentials. Importing the serverless
// app must remain safe; protected endpoints should fail closed at request time.
process.env.FIREBASE_SERVICE_ACCOUNT_JSON = '';
process.env.BOT_TOKEN = '';
process.env.WEBHOOK_SECRET = '';

test('serverless API module loads without production secrets', () => {
  const app = require('../api/index.js');
  assert.equal(typeof app, 'function');
});
