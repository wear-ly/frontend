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
  variant?: 'landing' | 'catalog';
};

const cardVariants = {
  landing: {
    media: 'aspect-413/493',
    imageLink: 'h-[78%]',
    addToCart: 'right-3 bottom-3 md:right-4 md:bottom-4',
    meta: 'flex items-start justify-between gap-3',
    title: 'text-sm md:text-base',
    price: 'text-sm md:text-base',
    cta: 'h-10 w-fit bg-transparent',
  },
  catalog: {
    media: 'aspect-171/305 md:aspect-413/493',
    imageLink: 'h-[68.5%] md:h-[78%]',
    addToCart: 'right-2 bottom-2 md:right-4 md:bottom-4',
    meta: 'flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-3',
    title: 'text-base',
    price: 'text-base',
    cta: 'h-12 w-full bg-[#fafafa] md:h-10 md:w-fit md:bg-transparent',
  },
} as const;

export default function LandingProductCard({
  id,
  href,
  image,
  title,
  price,
  imageClassName = 'object-cover object-top',
  ctaLabel,
  variant = 'landing',
}: LandingProductCardProps) {
  const { t } = useTranslation();
  const classes = cardVariants[variant];

  return (
    <article className="group flex w-full flex-col gap-3 md:gap-[19px]">
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-[#fafafa] ${classes.media}`}
      >
        <Link
          href={href}
          className={`relative aspect-258/387 shrink-0 overflow-hidden ${classes.imageLink}`}
        >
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
            iconClassName="size-5"
          />
        </div>

        <Link
          href={href}
          className={`absolute z-1 flex size-12 items-center justify-center rounded-full border-none bg-black text-white no-underline transition-transform duration-200 hover:scale-105 md:size-[60px] ${classes.addToCart}`}
          aria-label={t.landing.addToCart}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </Link>
      </div>

      <div className="flex flex-col gap-3 md:gap-[19px]">
        <div className={classes.meta}>
          <Link href={href} className="min-w-0 no-underline hover:underline">
            <h3
              className={`m-0 font-(family-name:--font-unbounded) font-medium break-words text-dark ${classes.title}`}
            >
              {title}
            </h3>
          </Link>
          <span
            className={`shrink-0 font-(family-name:--font-unbounded) font-light text-dark ${classes.price}`}
          >
            {price}
          </span>
        </div>
        <Link
          href={href}
          className={`inline-flex items-center justify-center rounded-[8px] border border-black px-4 font-(family-name:--font-unbounded) text-sm font-normal text-dark no-underline transition-colors hover:bg-black hover:text-white ${classes.cta}`}
        >
          {ctaLabel ?? t.landing.showMore}
        </Link>
      </div>
    </article>
  );
}
