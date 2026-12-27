import ProductCardSkeleton from '@/features/landing/ui/sections/LandingProductCard/ProductCardSkeleton';
import type { ProductCardLayout } from '@/features/landing/ui/sections/LandingProductCard/productCardClasses';
import SkeletonRegion from '@/widgets/Skeleton/SkeletonRegion';

type ProductCardSkeletonGridProps = {
  count: number;
  className: string;
  layout?: ProductCardLayout;
};

export default function ProductCardSkeletonGrid({
  count,
  className,
  layout,
}: ProductCardSkeletonGridProps) {
  return (
    <SkeletonRegion>
      <div className={className}>
        {Array.from({ length: count }, (_, index) => (
          <ProductCardSkeleton key={index} layout={layout} />
        ))}
      </div>
    </SkeletonRegion>
  );
}
