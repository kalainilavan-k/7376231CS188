'use client';
import { useEffect, useState } from 'react';
import NotificationCard from '../components/NotificationCard';

const TYPE_WEIGHT = { Placement: 3, Result: 2, Event: 1 };
const API = 'http://4.224.186.213/evaluation-service/notifications';

export default function PriorityInbox() {
  const [top, setTop] = useState([]);
  const [n, setN] = useState(10);

  useEffect(() => {
    fetch(API)
      .then(r => r.json())
      .then(data => {
        const scored = (data.notifications || []).map(notif => ({
          ...notif,
          score: (TYPE_WEIGHT[notif.Type] || 0) * 1e13 + new Date(notif.Timestamp).getTime()
        }));
        scored.sort((a, b) => b.score - a.score);
        setTop(scored.slice(0, n));
      });
  }, [n]);

  return (
    <main style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
      <h1>Priority Inbox</h1>
      <a href="/">← Back to All Notifications</a>

      <div style={{ margin: '16px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        <label>Show top:</label>
        {[10, 15, 20].map(val => (
          <button key={val} onClick={() => setN(val)}
            style={{ background: n === val ? '#1976d2' : '#eee', color: n === val ? 'white' : 'black', border: 'none', padding: '6px 14px', borderRadius: 4, cursor: 'pointer' }}>
            {val}
          </button>
        ))}
      </div>

      {top.map(notif => (
        <NotificationCard key={notif.ID} notification={notif} isNew={false} />
      ))}
    </main>
  );
}