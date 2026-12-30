'use client';

import { ReactNode, useEffect } from 'react';

type ModalProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

const Modal = ({ title, onClose, children }: ModalProps) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-120 flex items-center justify-center bg-black/20 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal
        aria-label={title}
        className="max-h-full w-full max-w-[680px] overflow-y-auto rounded-xl bg-white p-5 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="font-heading text-[20px] leading-6 font-normal">{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default Modal;
