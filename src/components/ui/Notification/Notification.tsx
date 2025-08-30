import React from 'react';
import { observer } from 'mobx-react';
import { uiStore } from '../../../store/UIStore';
import Icon from '../Icon/Icon';
import './Notification.scss';

const Notification: React.FC = observer(() => {
  const { notifications, removeNotification } = uiStore;

  if (notifications.length === 0) return null;

  return (
    <div className="notifications-container">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification notification--${notification.type}`}
        >
          <div className="notification-icon">
            {notification.type === 'success' && <Icon name="Check" size="small" />}
            {notification.type === 'error' && <Icon name="X" size="small" />}
            {notification.type === 'warning' && <Icon name="Settings" size="small" />}
            {notification.type === 'info' && <Icon name="Search" size="small" />}
          </div>
          
          <div className="notification-content">
            <p className="notification-message">{notification.message}</p>
          </div>
          
          <button
            className="notification-close"
            onClick={() => removeNotification(notification.id)}
          >
            <Icon name="X" size="small" />
          </button>
        </div>
      ))}
    </div>
  );
});

export default Notification;
