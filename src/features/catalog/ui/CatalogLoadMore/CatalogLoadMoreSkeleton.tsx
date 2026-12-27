import { catalogLoadMore } from '@/features/catalog/ui/catalogClasses';
import Skeleton from '@/widgets/Skeleton/Skeleton';
import SkeletonLine from '@/widgets/Skeleton/SkeletonLine';

export default function CatalogLoadMoreSkeleton() {
  return (
    <div aria-hidden className={catalogLoadMore.root}>
      <p className={catalogLoadMore.summary}>
        <SkeletonLine className="mx-auto w-60" />
      </p>
      <Skeleton className="mx-auto h-12 w-[min(100%,197px)] rounded-[10px]" />
    </div>
  );
}
