
import React from 'react';

interface ModalProps {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  show: boolean;
}

const Modal: React.FC<ModalProps> = ({ title, children, onClose, show }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-fade-in" aria-modal="true" role="dialog">
      <div className="bg-dark-surface rounded-xl shadow-2xl w-full max-w-lg m-4 animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-xl font-bold text-dark-text-primary">{title}</h3>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
