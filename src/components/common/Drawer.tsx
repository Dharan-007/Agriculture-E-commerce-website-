import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  position?: 'right' | 'left' | 'bottom';
  className?: string;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  children,
  position = 'right',
  className,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const positionStyles = {
    right: 'inset-y-0 right-0 max-w-md w-full animate-slide-left',
    left: 'inset-y-0 left-0 max-w-md w-full animate-slide-right',
    bottom: 'inset-x-0 bottom-0 max-h-[85vh] w-full rounded-t-2xl animate-slide-up',
  };

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={cn('pointer-events-auto absolute flex flex-col bg-white dark:bg-dark-card shadow-soft-xl dark:shadow-dark-lg border-mist dark:border-dark-border', positionStyles[position], className)}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-mist dark:border-dark-border bg-mist-light/50 dark:bg-dark-cardElevated/40">
            {typeof title === 'string' ? (
              <h3 className="text-lg font-heading font-semibold text-ink dark:text-dark-text">{title}</h3>
            ) : (
              title
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-ink-light dark:text-dark-textMuted hover:bg-mist dark:hover:bg-dark-cardElevated hover:text-ink dark:hover:text-dark-text transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">{children}</div>
        </div>
      </div>
    </div>,
    document.body
  );
};
