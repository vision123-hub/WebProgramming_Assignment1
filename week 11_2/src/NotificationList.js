const notifications = [
  { id: 1, type: 'success', message: 'Profile updated successfully' },
  { id: 2, type: 'warning', message: 'Password expires in 3 days' },
  { id: 3, type: 'info', message: 'New lecture materials available' },
];

function NotificationItem({ type, message }) {
  const appearance = {
    success: { icon: '✓', label: 'Success' },
    warning: { icon: '!', label: 'Warning' },
  }[type] || { icon: 'i', label: 'Information' };

  return (
    <li className={`notification notification--${type}`}>
      <span className="notification__icon" aria-hidden="true">{appearance.icon}</span>
      <span className="visually-hidden">{appearance.label}: </span>
      <span>{message}</span>
    </li>
  );
}

function NotificationList() {
  return (
    <ul className="notification-list" aria-label="Example notifications">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          type={notification.type}
          message={notification.message}
        />
      ))}
    </ul>
  );
}

export default NotificationList;
