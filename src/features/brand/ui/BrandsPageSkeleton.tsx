import SkeletonLine from '@/widgets/Skeleton/SkeletonLine';
import SkeletonRegion from '@/widgets/Skeleton/SkeletonRegion';

const SECTIONS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];

export default function BrandsPageSkeleton() {
  return (
    <SkeletonRegion className="space-y-12">
      <div className="mb-8 pb-3 text-xs">
        <SkeletonLine className="w-72" />
      </div>

      {SECTIONS.map((section) => (
        <div key={section} className="border-t border-black/10 py-10 first-of-type:border-t-0">
          <div className="grid items-start gap-8 lg:grid-cols-[5rem_minmax(0,1fr)]">
            <p className="text-[24px]">
              <SkeletonLine className="w-6" />
            </p>
            <div className="grid gap-3 text-sm leading-7 sm:grid-cols-2 lg:grid-cols-3">
              <SkeletonLine className="w-32" />
              <SkeletonLine className="w-24" />
            </div>
          </div>
        </div>
      ))}
    </SkeletonRegion>
  );
}
