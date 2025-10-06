import React, { createContext, useContext, useState, useCallback } from 'react';
import Notification, { type NotificationProps, type NotificationType } from './index';

interface NotificationContextType {
  showNotification: (notification: Omit<NotificationProps, 'id' | 'onClose'>) => string;
  hideNotification: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: React.ReactNode;
  maxNotifications?: number;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
  maxNotifications = 5,
}) => {
  const [notifications, setNotifications] = useState<NotificationProps[]>([]);

  const showNotification = useCallback(
    (notification: Omit<NotificationProps, 'id' | 'onClose'>) => {
      const id = Math.random().toString(36).substr(2, 9);
      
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
    [maxNotifications]
  );

  const hideNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id));
  }, []);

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

// Convenience hooks for different notification types
export const useNotificationHelpers = () => {
  const { showNotification } = useNotification();

  const showSuccess = useCallback(
    (message: string, title?: string, options?: Partial<NotificationProps>) =>
      showNotification({
        type: 'success',
        message,
        title,
        ...options,
      }),
    [showNotification]
  );

  const showError = useCallback(
    (message: string, title?: string, options?: Partial<NotificationProps>) =>
      showNotification({
        type: 'error',
        message,
        title,
        ...options,
      }),
    [showNotification]
  );

  const showWarning = useCallback(
    (message: string, title?: string, options?: Partial<NotificationProps>) =>
      showNotification({
        type: 'warning',
        message,
        title,
        ...options,
      }),
    [showNotification]
  );

  const showInfo = useCallback(
    (message: string, title?: string, options?: Partial<NotificationProps>) =>
      showNotification({
        type: 'info',
        message,
        title,
        ...options,
      }),
    [showNotification]
  );

  return {
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showNotification,
  };
};
