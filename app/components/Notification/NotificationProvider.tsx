import React, { useState, useCallback } from 'react';
import Notification, { type NotificationProps } from './index';
import { NotificationContext } from './context';

interface NotificationProviderProps {
  children: React.ReactNode;
  maxNotifications?: number;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children, maxNotifications = 5 }) => {
  const [notifications, setNotifications] = useState<NotificationProps[]>([]);

  const hideNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id));
  }, []);

  const showNotification = useCallback(
    (notification: Omit<NotificationProps, 'id' | 'onClose'>) => {
      const id = Math.random().toString(36).substring(2, 11);

      const newNotification: NotificationProps = {
        ...notification,
        id,
        onClose: hideNotification,
      };

      setNotifications((prev) => {
        const updated = [newNotification, ...prev];
        // Limit the number of notifications
        return updated.slice(0, maxNotifications);
      });

      return id;
    },
    [maxNotifications, hideNotification]
  );

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <NotificationContext.Provider value={{ showNotification, hideNotification, clearAll }}>
      {children}
      <div className="notification-container">
        {notifications.map((notification) => (
          <Notification key={notification.id} {...notification} />
        ))}
      </div>
    </NotificationContext.Provider>
  );
};
