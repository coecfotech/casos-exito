'use strict';

async function triggerRevalidation(model) {
  const secret = process.env.REVALIDATION_SECRET;
  const frontendUrl = process.env.FRONTEND_INTERNAL_URL || 'http://frontend:3000';

  if (!secret) return;

  try {
    await fetch(`${frontendUrl}/api/revalidate?secret=${secret}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model }),
    });
  } catch (err) {
    strapi.log.warn(`[revalidate] Failed to reach frontend: ${err.message}`);
  }
}

module.exports = {
  async afterCreate() {
    await triggerRevalidation('footer-navigation');
  },
  async afterUpdate() {
    await triggerRevalidation('footer-navigation');
  },
  async afterDelete() {
    await triggerRevalidation('footer-navigation');
  },
};
