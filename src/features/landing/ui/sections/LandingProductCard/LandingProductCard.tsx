'use client';

import Image from 'next/image';
import Link from 'next/link';

import WishlistButton from '@/features/wishlist/ui/WishlistButton/WishlistButton';
import { useTranslation } from '@/i18n/useTranslation';

type LandingProductCardProps = {
  id: string;
  href: string;
  image: { src: string; alt: string };
  title: string;
  price: string;
  imageClassName?: string;
  ctaLabel?: string;
  layout?: 'default' | 'catalog';
};

export default function LandingProductCard({
  id,
  href,
  image,
  title,
  price,
  imageClassName = 'object-cover object-top',
  ctaLabel,
  layout = 'default',
}: LandingProductCardProps) {
  const { t } = useTranslation();
  const isCatalog = layout === 'catalog';

  return (
    <article className="group flex w-full min-w-0 flex-col gap-3 md:gap-5 pb-[11px]">
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-[#fafafa] ${
          isCatalog ? 'aspect-171/305 md:aspect-413/493' : 'aspect-413/493'
        }`}
      >
        <Link href={href} className="relative aspect-258/387 h-[78%] shrink-0 overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 80vw, 258px"
            className={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${imageClassName}`}
          />
        </Link>

        <div className="absolute top-3 right-3 z-1 md:top-4 md:right-4">
          <WishlistButton
            productId={id}
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-none bg-transparent p-0 text-dark transition-transform hover:scale-110"
            iconClassName="size-6"
          />
        </div>

        <Link
          href={href}
          className="absolute right-3 bottom-3 z-1 flex size-12 items-center justify-center rounded-full border-none bg-black text-white no-underline transition-transform duration-200 hover:scale-105 md:right-4 md:bottom-4 md:size-[60px]"
          aria-label={t.landing.addToCart}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="3.75 3.75 16.5 16.5"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-[16.5px]"
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </Link>
      </div>

      <div
        className={
          isCatalog
            ? 'md:flex md:items-start md:justify-between md:gap-3'
            : 'flex items-start justify-between gap-3'
        }
      >
        <Link href={href} title={title} className="block min-w-0 no-underline hover:underline">
          <h3
            className={`m-0 line-clamp-2 min-h-[2lh] font-(family-name:--font-unbounded) break-words text-dark md:text-base md:font-medium ${
              isCatalog ? 'text-[15px] leading-5 font-semibold' : 'text-sm font-medium'
            }`}
          >
            {title}
          </h3>
        </Link>
        <span
          className={`shrink-0 font-(family-name:--font-unbounded) font-light text-dark md:text-base ${
            isCatalog ? 'mt-3 block text-base md:mt-0' : 'text-sm'
          }`}
        >
          {price}
        </span>
      </div>
      <Link
        href={href}
        className={`inline-flex items-center justify-center rounded-[8px] border border-black bg-transparent px-4 font-(family-name:--font-unbounded) font-normal text-dark no-underline transition-colors hover:bg-black hover:text-white active:bg-black active:text-white ${
          isCatalog ? 'h-12 w-full text-base md:w-fit' : 'h-10 w-fit text-sm'
        }`}
      >
        {ctaLabel ?? t.landing.showMore}
      </Link>
    </article>
  );
}
