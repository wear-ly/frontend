import {
  productCardClasses,
  type ProductCardLayout,
} from '@/features/landing/ui/sections/LandingProductCard/productCardClasses';
import Skeleton from '@/widgets/Skeleton/Skeleton';
import SkeletonLine from '@/widgets/Skeleton/SkeletonLine';

type ProductCardSkeletonProps = {
  layout?: ProductCardLayout;
};

export default function ProductCardSkeleton({ layout = 'default' }: ProductCardSkeletonProps) {
  const classes = productCardClasses[layout];

  return (
    <div aria-hidden className={classes.root}>
      <div className={classes.media}>
        <Skeleton className={classes.photo} />
        <Skeleton className={classes.addToCart} />
      </div>
      <div className={classes.meta}>
        <div className={`${classes.title} flex-1`}>
          <SkeletonLine className="w-11/12" />
          <SkeletonLine className="w-3/5" />
        </div>
        <div className={classes.price}>
          <SkeletonLine className="w-12" />
        </div>
      </div>
      <Skeleton className={`${classes.cta} min-w-34`} />
    </div>
  );
}
