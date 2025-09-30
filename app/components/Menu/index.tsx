import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import './Menu.scss';

export interface MenuProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  anchorOrigin?: {
    vertical: 'top' | 'bottom';
    horizontal: 'left' | 'right';
  };
  transformOrigin?: {
    vertical: 'top' | 'bottom';
    horizontal: 'left' | 'right';
  };
}

export interface MenuItemProps {
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const MenuItem: React.FC<MenuItemProps> = ({ onClick, disabled = false, className = '', children }) => {
  return (
    <div
      className={clsx('menu-item', className, { 'menu-item--disabled': disabled })}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </div>
  );
};

const Menu: React.FC<MenuProps> = ({
  anchorEl,
  open,
  onClose,
  children,
  className = '',
  anchorOrigin = { vertical: 'bottom', horizontal: 'right' },
  transformOrigin = { vertical: 'top', horizontal: 'right' },
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (open && anchorEl && menuRef.current) {
      const anchorRect = anchorEl.getBoundingClientRect();
      const menuRect = menuRef.current.getBoundingClientRect();

      let top = 0;
      let left = 0;

      // Calculate vertical position
      if (anchorOrigin.vertical === 'bottom') {
        top = anchorRect.bottom;
      } else {
        top = anchorRect.top;
      }

      // Calculate horizontal position
      if (anchorOrigin.horizontal === 'right') {
        left = anchorRect.right - menuRect.width;
      } else {
        left = anchorRect.left;
      }

      // Adjust for transform origin
      if (transformOrigin.vertical === 'bottom') {
        top -= menuRect.height;
      }

      if (transformOrigin.horizontal === 'left') {
        left += menuRect.width;
      }

      // Keep menu within viewport
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      if (left + menuRect.width > viewportWidth) {
        left = viewportWidth - menuRect.width - 8;
      }
      if (left < 8) {
        left = 8;
      }
      if (top + menuRect.height > viewportHeight) {
        top = viewportHeight - menuRect.height - 8;
      }
      if (top < 8) {
        top = 8;
      }

      setPosition({ top, left });
    }
  }, [open, anchorEl, anchorOrigin, transformOrigin]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !anchorEl?.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, onClose, anchorEl]);

  if (!open) return null;

  const menuContent = (
    <div
      ref={menuRef}
      className={clsx('custom-menu', className)}
      style={{
        position: 'fixed',
        top: position.top,
        left: position.left,
        zIndex: 1300,
      }}
    >
      {children}
    </div>
  );

  return createPortal(menuContent, document.body);
};

export default Menu;
