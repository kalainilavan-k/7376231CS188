export default function NotificationCard({ notification, isNew }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: 8,
      padding: 16,
      marginBottom: 12,
      background: isNew ? '#e8f4fd' : '#fff',  // blue tint if unread
    }}>
      <span style={{
        background: notification.Type === 'Placement' ? 'green' :
                    notification.Type === 'Result' ? 'orange' : 'purple',
        color: 'white',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 12,
      }}>
        {notification.Type}
      </span>
      {isNew && <span style={{ marginLeft: 8, color: 'blue', fontSize: 12 }}>NEW</span>}
      <p style={{ margin: '8px 0 4px' }}>{notification.Message}</p>
      <small style={{ color: '#888' }}>{notification.Timestamp}</small>
    </div>
  );
}