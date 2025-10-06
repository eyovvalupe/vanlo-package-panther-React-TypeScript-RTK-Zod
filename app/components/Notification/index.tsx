import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './Notification.scss';
import clsx from 'clsx';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface NotificationProps {
  id: string;
  type: NotificationType;
  title?: string;
  message: string;
  duration?: number;
  onClose: (id: string) => void;
  icon?: React.ReactNode;
}

const Notification: React.FC<NotificationProps> = ({ id, type, title, message, duration = 5000, onClose, icon }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose(id);
    }, 300);
  };

  const getDefaultIcon = () => {
    switch (type) {
      case 'success':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M7 12.5L10 15.5L17 8.5"
              stroke="#131927"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
              stroke="#131927"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        );
      case 'error':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M16.667 10A6.667 6.667 0 1 1 3.333 10a6.667 6.667 0 0 1 13.334 0Z" fill="#ef4444" />
            <path
              d="M12.5 7.5 7.5 12.5M7.5 7.5l5 5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'warning':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M8.574 2.36a1.598 1.598 0 0 1 2.852 0l7.005 14.01a1.598 1.598 0 0 1-1.426 2.297H3.995a1.598 1.598 0 0 1-1.426-2.296L8.574 2.36Z"
              fill="#f59e0b"
            />
            <path
              d="M10 7.5V10M10 12.5h.008"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'info':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M9 9L13.5 12L18 9"
              stroke="#131927"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path d="M3 13.5H5" stroke="#131927" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M1 10.5H5" stroke="#131927" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path
              d="M5 7.5V7C5 5.89543 5.89543 5 7 5H20C21.1046 5 22 5.89543 22 7V17C22 18.1046 21.1046 19 20 19H7C5.89543 19 5 18.1046 5 17V16.5"
              stroke="#131927"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return createPortal(
    <div
      className={clsx('notification', `notification--${type}`, {
        'notification--visible': isVisible,
        'notification--exiting': isExiting,
      })}
    >
      <div className="notification__icon">{icon || getDefaultIcon()}</div>
      <div className="notification__content">
        {title && <div className="notification__title">{title}</div>}
        <div className="notification__message">{message}</div>
      </div>
      {/* <button
        className="notification__close"
        onClick={handleClose}
        aria-label="Close notification"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M10.5 3.5 3.5 10.5M3.5 3.5l7 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button> */}
    </div>,
    document.body
  );
};

export default Notification;
