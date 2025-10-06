import { useCallback, useContext } from 'react';
import type { NotificationProps } from './index';
import { NotificationContext } from './context';

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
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
