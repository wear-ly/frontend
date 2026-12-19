import SkeletonLine from '@/widgets/Skeleton/SkeletonLine';
import SkeletonRegion from '@/widgets/Skeleton/SkeletonRegion';

const ROWS = ['first', 'second', 'third', 'fourth'];

export default function SearchResultsSkeleton() {
  return (
    <SkeletonRegion className="py-1">
      {ROWS.map((row) => (
        <div key={row} className="flex flex-col gap-0.5 px-4 py-2.5">
          <div className="text-base leading-snug">
            <SkeletonLine className="w-3/5" />
          </div>
          <div className="text-sm">
            <SkeletonLine className="w-1/4" />
          </div>
        </div>
      ))}
    </SkeletonRegion>
  );
}
