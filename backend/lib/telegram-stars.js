const DEFAULT_PROCESSING_LEASE_MS = 2 * 60 * 1000;

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Idempotently fulfills a validated Telegram Stars charge.
 *
 * A short lease serializes duplicate webhook deliveries by charge ID. The
 * per-user transaction records the charge and entitlement together, so a
 * retry after a partial failure cannot extend an XP boost or grant twice.
 * The final payment record is written only after the user transaction commits.
 */
async function fulfillStarsPayment({
  database,
  chargeId,
  userId,
  productId,
  productName,
  amount,
  isWallpaper,
  now = Date.now(),
  processingLeaseMs = DEFAULT_PROCESSING_LEASE_MS
}) {
  if (!database || typeof database.ref !== 'function') {
    throw new TypeError('Firebase Admin database is required');
  }
  if (!chargeId || !userId || !productId || !Number.isSafeInteger(amount) || amount <= 0) {
    throw new TypeError('Invalid validated payment details');
  }

  const paymentRef = database.ref(`payments/${chargeId}`);
  const claim = await paymentRef.transaction(current => {
    if (current?.status === 'fulfilled') return;
    if (current && !['processing', 'retryable', 'failed'].includes(current.status)) return;
    if (current?.userId && current.userId !== userId) return;
    if (current?.productId && current.productId !== productId) return;
    if (current?.amount !== undefined && Number(current.amount) !== amount) return;
    if (
      current?.status === 'processing'
      && Number.isFinite(Number(current.processingAt))
      && now - Number(current.processingAt) < processingLeaseMs
    ) return;

    return {
      ...(isObject(current) ? current : {}),
      chargeId,
      userId,
      productId,
      productName,
      amount,
      currency: 'XTR',
      status: 'processing',
      processingAt: now,
      createdAt: current?.createdAt || now,
      updatedAt: now
    };
  }, undefined, false);

  const currentPayment = claim.snapshot.val();
  if (!claim.committed) {
    if (
      currentPayment
      && (
        (currentPayment.userId && currentPayment.userId !== userId)
        || (currentPayment.productId && currentPayment.productId !== productId)
        || (currentPayment.amount !== undefined && Number(currentPayment.amount) !== amount)
      )
    ) {
      return { status: 'conflict' };
    }
    if (currentPayment?.status === 'fulfilled' || (currentPayment && !currentPayment.status)) {
      return { status: 'duplicate' };
    }
    return { status: 'processing' };
  }

  const userRef = database.ref(`users/${userId}`);
  const grant = await userRef.transaction(current => {
    const user = isObject(current) ? { ...current } : {};
    const paymentGrants = isObject(user.paymentGrants) ? { ...user.paymentGrants } : {};

    // The charge marker and entitlement are committed in the same user-node
    // transaction. Retries after a crash observe the marker and do not grant
    // the same entitlement or extend an XP boost again.
    if (paymentGrants[chargeId]) return;

    if (isWallpaper) {
      user.unlockedWallpapers = isObject(user.unlockedWallpapers)
        ? { ...user.unlockedWallpapers, [productId]: true }
        : { [productId]: true };
    } else {
      user.ownedItems = isObject(user.ownedItems)
        ? { ...user.ownedItems, [productId]: true }
        : { [productId]: true };

      if (productId === 'xp_boost_week') {
        const previousExpiry = Number(user.xpBoostExpiry) || 0;
        user.xpBoostExpiry = Math.max(now, previousExpiry) + 7 * 24 * 60 * 60 * 1000;
      } else if (productId === 'badge_champion') {
        user.badges = isObject(user.badges)
          ? { ...user.badges, champion: true }
          : { champion: true };
      }
    }

    user.paymentGrants = {
      ...paymentGrants,
      [chargeId]: { productId, amount, currency: 'XTR', grantedAt: now }
    };
    return user;
  }, undefined, false);

  const userAfterGrant = grant.snapshot.val();
  if (!userAfterGrant?.paymentGrants?.[chargeId]) {
    throw new Error('Payment entitlement transaction did not commit');
  }

  await paymentRef.set({
    chargeId,
    userId,
    productId,
    productName,
    amount,
    currency: 'XTR',
    status: 'fulfilled',
    timestamp: currentPayment?.createdAt || now,
    fulfilledAt: now
  });

  return { status: 'fulfilled' };
}

module.exports = { fulfillStarsPayment };
