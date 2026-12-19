export type ProductCardLayout = 'default' | 'featured' | 'catalog';

const shared = {
  root: 'group flex w-full min-w-0 flex-col gap-3 pb-[11px]',
  media: 'relative flex w-full items-center justify-center overflow-hidden bg-[#fafafa]',
  photo: 'aspect-258/387 h-[78%] shrink-0',
  wishlist: 'absolute top-3 right-3 z-1',
  addToCart: 'absolute right-3 bottom-3 z-1 size-12 rounded-full md:right-4 md:bottom-4 md:size-15',
  title:
    'm-0 line-clamp-2 font-(family-name:--font-unbounded) break-words text-dark md:text-base md:font-medium',
  price: 'shrink-0 font-(family-name:--font-unbounded) font-light text-dark md:text-base',
  cta: 'rounded-[8px]',
} as const;

const featured = {
  ...shared,
  root: `${shared.root} md:gap-4`,
  media: `${shared.media} aspect-413/493 md:aspect-413/387`,
  photo: `${shared.photo} md:h-full`,
  wishlist: `${shared.wishlist} md:top-5 md:right-[11px]`,
  meta: 'flex items-start justify-between gap-3 md:pr-4',
  title: `${shared.title} text-sm font-medium`,
  price: `${shared.price} text-sm`,
  cta: `${shared.cta} h-10 w-fit px-4 text-sm md:h-[50px] md:px-3.5 md:text-base`,
  ctaColors: 'border-[#4d4d4d] bg-[#fafafa]',
} as const;

export const productCardClasses = {
  featured,
  default: {
    ...featured,
    title: `${featured.title} min-h-[2lh]`,
  },
  catalog: {
    ...shared,
    root: `${shared.root} md:gap-5`,
    media: `${shared.media} aspect-171/305 md:aspect-413/493`,
    wishlist: `${shared.wishlist} md:top-4 md:right-4`,
    meta: 'md:flex md:items-start md:justify-between md:gap-3',
    title: `${shared.title} min-h-[2lh] text-[15px] leading-5 font-semibold`,
    price: `${shared.price} mt-3 block text-base md:mt-0`,
    cta: `${shared.cta} h-12 w-full px-4 text-base md:w-fit`,
    ctaColors: 'border-black bg-transparent',
  },
} as const;
