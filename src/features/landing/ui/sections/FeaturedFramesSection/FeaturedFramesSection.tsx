'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useLandingData } from '@/features/landing/lib/useLandingData';
import LandingProductCard from '@/features/landing/ui/sections/LandingProductCard/LandingProductCard';
import { landingSection } from '@/features/landing/ui/sections/landingSectionClasses';

export default function FeaturedFramesSection() {
  const { featuredFrames } = useLandingData();
  const { lookEditorial, lookProduct, scentProduct, scentEditorial } = featuredFrames;

  return (
    <section className={landingSection.section}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-12 md:gap-20 lg:gap-[120px]">
        <div className={landingSection.splitRow}>
          <Link
            href={lookEditorial.href}
            className={`${landingSection.splitEditorial} bg-[#f5f5f5]`}
          >
            <Image
              src={lookEditorial.image.src}
              alt={lookEditorial.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 630px"
              quality={80}
              className="object-cover object-top"
            />
            <p className={`${landingSection.editorialTitle} text-white`}>{lookEditorial.title}</p>
          </Link>

          <div className={landingSection.splitCard}>
            <LandingProductCard
              id={lookProduct.id}
              href={lookProduct.href}
              image={lookProduct.image}
              title={lookProduct.title}
              price={lookProduct.price}
              imageClassName="object-contain"
              layout="featured"
            />
          </div>
        </div>

        <div className={`${landingSection.splitRow} md:justify-end`}>
          <div className={landingSection.splitCard}>
            <LandingProductCard
              id={scentProduct.id}
              href={scentProduct.href}
              image={scentProduct.image}
              title={scentProduct.title}
              price={scentProduct.price}
              imageClassName="object-contain"
              layout="featured"
            />
          </div>

          <Link
            href={scentEditorial.href}
            className={`${landingSection.splitEditorial} bg-[#1f4d3a]`}
          >
            <Image
              src={scentEditorial.image.src}
              alt={scentEditorial.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 630px"
              quality={80}
              className="object-cover"
            />
            <p className={`${landingSection.editorialTitle} text-white`}>{scentEditorial.title}</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
