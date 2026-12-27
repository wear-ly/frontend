'use client';

import type { ReactNode } from 'react';

import { useTranslation } from '@/i18n/useTranslation';

type SkeletonRegionProps = {
  children: ReactNode;
  className?: string;
};

export default function SkeletonRegion({ children, className }: SkeletonRegionProps) {
  const { t } = useTranslation();

  return (
    <div role="status" className={className}>
      <span className="sr-only">{t.common.loading}</span>
      {children}
    </div>
  );
}
