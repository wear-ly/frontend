'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';

import type { CatalogScope } from '@/features/catalog/model/catalogCategory';
import { useCatalogBanner } from '@/features/catalog/lib/useCatalogBanner';

import { catalogSection } from '../catalogClasses';

type CatalogBannerProps = {
  category: CatalogScope;
};

type BannerStyle = CSSProperties & {
  '--banner-image': string;
  '--banner-mobile-image': string;
};

export default function CatalogBanner({ category }: CatalogBannerProps) {
  const { image, title, description, mobileDescription, shopNowLabel } = useCatalogBanner(category);

  const style: BannerStyle = {
    '--banner-image': `url(${image.src})`,
    '--banner-mobile-image': `url(${image.mobileSrc})`,
  };

  return (
    <section className={catalogSection.banner} style={style} aria-label={image.alt}>
      <div className={catalogSection.bannerContent}>
        <h1 className={catalogSection.bannerTitle}>{title}</h1>
        <p className={`${catalogSection.bannerDescription} max-md:hidden`}>{description}</p>
        <p className={`${catalogSection.bannerDescription} md:hidden`}>{mobileDescription}</p>
        <Link href="#catalog-products" className={catalogSection.bannerButton}>
          {shopNowLabel}
        </Link>
      </div>
    </section>
  );
}
