'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useLandingData } from '@/features/landing/lib/useLandingData';
import { landingSection } from '@/features/landing/ui/sections/landingSectionClasses';

export default function CampaignBannerSection() {
  const { campaign } = useLandingData();

  return (
    <section className={landingSection.section} aria-label={campaign.image.alt}>
      <div
        className={`${landingSection.breakout} h-[480px] overflow-hidden sm:h-[560px] md:h-[850px]`}
      >
        <Image
          src={campaign.image.src}
          alt={campaign.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 1440px"
          quality={80}
          priority
          className="z-0 object-cover object-[center_20%]"
        />
        <div className="layout-gutter absolute inset-0 z-10 flex flex-col justify-end pb-8">
          <div className="flex max-w-[421px] flex-col items-start gap-3">
            <h2 className="m-0 font-(family-name:--font-unbounded) text-[20px] font-medium text-black uppercase md:text-[25px] md:tracking-[-0.035em]">
              {campaign.title}
            </h2>
            <p className="m-0 font-(family-name:--font-pt-sans-caption) text-base font-normal text-black md:text-[20px]">
              {campaign.subtitle}
            </p>
            <Link
              href={campaign.href}
              className="mt-1 inline-flex h-11 w-[138px] items-center justify-center rounded-[9px] border border-black bg-transparent font-(family-name:--font-pt-sans-caption) text-sm font-normal text-black no-underline transition-opacity hover:opacity-70 md:h-10 md:border-black/40"
            >
              {campaign.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
