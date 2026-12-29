const test = require('node:test');
const assert = require('node:assert/strict');
const { fulfillStarsPayment } = require('../lib/telegram-stars');

function createFakeDatabase(seed = {}) {
  const data = structuredClone(seed);
  return {
    data,
    ref(path) {
      return {
        transaction: async update => {
          const parts = path.split('/');
          let parent = data;
          for (const part of parts.slice(0, -1)) {
            parent[part] ||= {};
            parent = parent[part];
          }
          const key = parts.at(-1);
          const before = parent[key] === undefined ? null : structuredClone(parent[key]);
          const after = update(before === null ? null : structuredClone(before));
          if (after === undefined) {
            return { committed: false, snapshot: { val: () => before } };
          }
          parent[key] = structuredClone(after);
          return { committed: true, snapshot: { val: () => structuredClone(parent[key]) } };
        },
        set: async value => {
          const parts = path.split('/');
          let parent = data;
          for (const part of parts.slice(0, -1)) {
            parent[part] ||= {};
            parent = parent[part];
          }
          parent[parts.at(-1)] = structuredClone(value);
        }
      };
    }
  };
}

const base = {
  chargeId: 'charge_123',
  userId: 'telegram_42',
  productId: 'galaxy',
  productName: 'Galaxy',
  amount: 35,
  isWallpaper: true,
  now: 1_800_000_000_000
};

test('grants a wallpaper and records a fulfilled payment', async () => {
  const db = createFakeDatabase();
  const result = await fulfillStarsPayment({ database: db, ...base });

  assert.equal(result.status, 'fulfilled');
  assert.equal(db.data.users.telegram_42.unlockedWallpapers.galaxy, true);
  assert.equal(db.data.users.telegram_42.paymentGrants.charge_123.productId, 'galaxy');
  assert.equal(db.data.payments.charge_123.status, 'fulfilled');
  assert.equal(db.data.payments.charge_123.amount, 35);
});

test('duplicate webhook delivery does not grant a second time', async () => {
  const db = createFakeDatabase();
  await fulfillStarsPayment({ database: db, ...base });
  const duplicate = await fulfillStarsPayment({ database: db, ...base, now: base.now + 1000 });

  assert.equal(duplicate.status, 'duplicate');
  assert.deepEqual(Object.keys(db.data.users.telegram_42.paymentGrants), ['charge_123']);
});

test('concurrent webhook delivery cannot claim an active processing charge twice', async () => {
  const db = createFakeDatabase();
  const [first, second] = await Promise.all([
    fulfillStarsPayment({ database: db, ...base }),
    fulfillStarsPayment({ database: db, ...base, now: base.now + 1000 })
  ]);

  assert.deepEqual([first.status, second.status].sort(), ['fulfilled', 'processing']);
  assert.equal(Object.keys(db.data.users.telegram_42.paymentGrants).length, 1);
});

test('XP boost retries do not extend expiry twice', async () => {
  const db = createFakeDatabase({ users: { telegram_42: { xpBoostExpiry: base.now - 1000 } } });
  const payment = { ...base, productId: 'xp_boost_week', productName: 'XP Boost 7 Days', amount: 25, isWallpaper: false };
  await fulfillStarsPayment({ database: db, ...payment });
  const expectedExpiry = base.now + 7 * 24 * 60 * 60 * 1000;
  await fulfillStarsPayment({ database: db, ...payment, now: base.now + 500 });

  assert.equal(db.data.users.telegram_42.xpBoostExpiry, expectedExpiry);
  assert.equal(db.data.users.telegram_42.ownedItems.xp_boost_week, true);
});

test('does not reuse an existing charge ID for another product', async () => {
  const db = createFakeDatabase({
    payments: {
      charge_123: {
        chargeId: 'charge_123',
        userId: 'telegram_42',
        productId: 'sakura',
        amount: 35,
        currency: 'XTR',
        status: 'fulfilled'
      }
    }
  });
  const result = await fulfillStarsPayment({ database: db, ...base });

  assert.equal(result.status, 'duplicate');
  assert.equal(db.data.users, undefined);
});

test('rejects invalid payment inputs', async () => {
  await assert.rejects(
    () => fulfillStarsPayment({ database: createFakeDatabase(), ...base, amount: 0 }),
    /Invalid validated payment details/
  );
});
