'use client';

import Image from 'next/image';
import Link from 'next/link';

import {
  productCardClasses,
  type ProductCardLayout,
} from '@/features/landing/ui/sections/LandingProductCard/productCardClasses';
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
  layout?: ProductCardLayout;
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
  const classes = productCardClasses[layout];

  return (
    <article className={classes.root}>
      <div className={classes.media}>
        <Link href={href} className={`relative overflow-hidden ${classes.photo}`}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 80vw, 258px"
            className={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${imageClassName}`}
          />
        </Link>

        <div className={classes.wishlist}>
          <WishlistButton
            productId={id}
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-none bg-transparent p-0 text-dark transition-transform hover:scale-110"
            iconClassName="size-6"
          />
        </div>

        <Link
          href={href}
          className={`flex items-center justify-center border-none bg-black text-white no-underline transition-transform duration-200 hover:scale-105 ${classes.addToCart}`}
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

      <div className={classes.meta}>
        <Link href={href} title={title} className="block min-w-0 no-underline hover:underline">
          <h3 className={classes.title}>{title}</h3>
        </Link>
        <span className={classes.price}>{price}</span>
      </div>
      <Link
        href={href}
        className={`inline-flex items-center justify-center border font-(family-name:--font-unbounded) font-normal text-dark no-underline transition-colors hover:bg-black hover:text-white active:bg-black active:text-white ${classes.ctaColors} ${classes.cta}`}
      >
        {ctaLabel ?? t.landing.showMore}
      </Link>
    </article>
  );
}
