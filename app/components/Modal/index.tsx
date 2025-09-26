import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Modal.scss';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  showCloseButton?: boolean;
  disableBackdropClick?: boolean;
  size?: string;
  // CSS customization props
  overlayStyle?: React.CSSProperties;
  modalStyle?: React.CSSProperties;
  headerStyle?: React.CSSProperties;
  titleStyle?: React.CSSProperties;
  contentStyle?: React.CSSProperties;
  actionsStyle?: React.CSSProperties;
  closeButtonStyle?: React.CSSProperties;
}

const Modal = ({
  open,
  onClose,
  title,
  children,
  actions,
  className = '',
  showCloseButton = true,
  disableBackdropClick = false,
  size = 'medium',
  overlayStyle,
  modalStyle,
  headerStyle,
  titleStyle,
  contentStyle,
  actionsStyle,
  closeButtonStyle,
}: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open, onClose]);

  const handleBackdropClick = (event: React.MouseEvent) => {
    if (!disableBackdropClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleCloseClick = () => {
    onClose();
  };

  if (!open) return null;

  const modalContent = (
    <div 
      className={`modal-overlay ${className}`} 
      onClick={handleBackdropClick}
      style={overlayStyle}
    >
      <div 
        className={`modal-container ${size}`} 
        ref={modalRef}
        style={modalStyle}
      >
        {title && (
          <div className="modal-header" style={headerStyle}>
            <h2 className="modal-title" style={titleStyle}>
              {title}
            </h2>
            {showCloseButton && (
              <button 
                className="modal-close-button" 
                onClick={handleCloseClick}
                style={closeButtonStyle}
                aria-label="Close modal"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path 
                    d="M18 6L6 18M6 6L18 18" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>
        )}

        <div className="modal-content" style={contentStyle}>
          {children}
        </div>

        {actions && (
          <div className="modal-actions" style={actionsStyle}>
            {actions}
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default Modal;