'use client';
import { useEffect, useState } from 'react';
import NotificationCard from './components/NotificationCard';

const API = 'http://4.224.186.213/evaluation-service/notifications';

export default function Home() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const [seen, setSeen] = useState(new Set());

  useEffect(() => {
    const params = new URLSearchParams({ limit: 20, page });
    if (filter) params.append('notification_type', filter);

    fetch(`${API}?${params}`)
      .then(r => r.json())
      .then(data => {
        setNotifications(data.notifications || []);
      });
  }, [filter, page]);

  // Mark as seen when viewed
  useEffect(() => {
    const ids = new Set(notifications.map(n => n.ID));
    setSeen(prev => new Set([...prev, ...ids]));
  }, [notifications]);

  return (
    <main style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
      <h1>Campus Notifications</h1>
      <a href="/priority">→ Go to Priority Inbox</a>

      {/* Filter buttons */}
      <div style={{ margin: '16px 0', display: 'flex', gap: 8 }}>
        {['', 'Event', 'Result', 'Placement'].map(type => (
          <button key={type} onClick={() => { setFilter(type); setPage(1); }}
            style={{ background: filter === type ? '#1976d2' : '#eee', color: filter === type ? 'white' : 'black', border: 'none', padding: '6px 14px', borderRadius: 4, cursor: 'pointer' }}>
            {type || 'All'}
          </button>
        ))}
      </div>

      {notifications.map(n => (
        <NotificationCard key={n.ID} notification={n} isNew={!seen.has(n.ID)} />
      ))}

      {/* Pagination */}
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
        <span>Page {page}</span>
        <button onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </main>
  );
}