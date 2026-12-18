import { useEffect } from 'react';
import { Poppins } from 'next/font/google';

import LeaveReviewModalContent from '@/features/reviews/ui/LeaveReviewModal/LeaveReviewModalContent';

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['300'],
  variable: '--font-poppins',
});

type LeaveReviewModalProps = {
  isOpen: boolean;
  onClose: () => void;
  productImage: string;
  productBrand: string;
  productName: string;
  productSize: string;
  productCode: string;
};

export default function LeaveReviewModal({
  isOpen,
  onClose,
  productImage,
  productBrand,
  productName,
  productSize,
  productCode,
}: LeaveReviewModalProps) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={`${poppins.variable} fixed inset-0 z-[120] flex items-start justify-center 
      overflow-y-auto p-4 bg-black/20 backdrop-blur-[20px]`}
      onClick={onClose}
    >
      <LeaveReviewModalContent
        onClose={onClose}
        productImage={productImage}
        productBrand={productBrand}
        productName={productName}
        productSize={productSize}
        productCode={productCode}
      />
    </div>
  );
}
