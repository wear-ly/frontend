'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useLandingData } from '@/features/landing/lib/useLandingData';
import LandingProductCard from '@/features/landing/ui/sections/LandingProductCard/LandingProductCard';
import { landingSection } from '@/features/landing/ui/sections/landingSectionClasses';

export default function EyewearSection() {
  const { eyewear } = useLandingData();

  return (
    <section className={landingSection.section}>
      <div className={`${landingSection.splitRow} mx-auto w-full max-w-[1280px] md:justify-end`}>
        <div className={landingSection.splitCard}>
          <LandingProductCard
            id={eyewear.product.id}
            href={eyewear.product.href}
            image={eyewear.product.image}
            title={eyewear.product.title}
            price={eyewear.product.price}
            imageClassName="object-contain"
            layout="featured"
          />
        </div>

        <Link
          href={eyewear.editorial.href}
          className={`${landingSection.splitEditorial} bg-[#fafafa]`}
        >
          <Image
            src={eyewear.editorial.src}
            alt={eyewear.editorial.alt}
            fill
            sizes="(max-width: 768px) 100vw, 630px"
            quality={80}
            className="object-cover object-top"
          />
          <p className={`${landingSection.editorialTitle} text-black`}>{eyewear.title}</p>
        </Link>
      </div>
    </section>
  );
}
