const axios = require('axios');
const { log } = require('./logger');

// Weight map: higher = more important
const TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

async function getTopNotifications(n = 10) {
  try {
    log('info', 'Fetching notifications from API');

    const response = await axios.get(
      'http://4.224.186.213/evaluation-service/notifications'
    );

    const notifications = response.data.notifications;
    log('info', 'Notifications fetched', { count: notifications.length });

    // Score each notification
    const scored = notifications.map((notif) => {
      const typeWeight = TYPE_WEIGHT[notif.Type] || 0;
      const recencyScore = new Date(notif.Timestamp).getTime(); // newer = bigger number
      return { ...notif, score: typeWeight * 1e13 + recencyScore };
      // Multiply typeWeight so it always beats recency
    });

    // Sort by score descending, take top N
    const topN = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, n);

    log('info', `Top ${n} notifications computed`);
    return topN;

  } catch (error) {
    log('error', 'Failed to fetch notifications', { error: error.message });
    throw error;
  }
}

// Run it
getTopNotifications(10).then((results) => {
  console.log('\n=== TOP 10 PRIORITY NOTIFICATIONS ===\n');
  results.forEach((n, i) => {
    console.log(`${i + 1}. [${n.Type}] ${n.Message} — ${n.Timestamp}`);
  });
});