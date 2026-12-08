'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';

import type { CatalogScope } from '@/features/catalog/model/catalogCategory';
import { useCatalogBanner } from '@/features/catalog/lib/useCatalogBanner';
import { catalogSection } from '@/features/catalog/ui/catalogClasses';

type CatalogBannerProps = {
  category: CatalogScope;
};

export default function CatalogBanner({ category }: CatalogBannerProps) {
  const { image, title, description, mobileDescription, shopNowLabel } = useCatalogBanner(category);

  const bannerStyle = {
    '--catalog-banner-image': `url(${image.src})`,
    '--catalog-banner-image-mobile': `url(${image.mobileSrc})`,
  } as CSSProperties;

  return (
    <section className={catalogSection.banner} style={bannerStyle} aria-label={image.alt}>
      <div className={catalogSection.bannerContainer}>
        <div className={catalogSection.bannerContent}>
          <h1 className={catalogSection.bannerTitle}>{title}</h1>
          <p className={`${catalogSection.bannerDescription} md:hidden`}>{mobileDescription}</p>
          <p className={`${catalogSection.bannerDescription} max-md:hidden`}>{description}</p>
          <Link href="#catalog-products" className={`btn-primary ${catalogSection.bannerButton}`}>
            {shopNowLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
