import Skeleton from '@/widgets/Skeleton/Skeleton';
import SkeletonLine from '@/widgets/Skeleton/SkeletonLine';
import SkeletonRegion from '@/widgets/Skeleton/SkeletonRegion';

const THUMBNAILS = ['front', 'back', 'detail'];
const SIZES = ['s', 'm', 'l', 'xl'];
const COLORS = ['first', 'second'];
const INFO_TABS = ['materials', 'measurements', 'packaging', 'shipping'];

export default function ProductPageSkeleton() {
  return (
    <SkeletonRegion className="mb-16 pt-4 md:mb-24 md:pt-10.5">
      <div className="mb-6 text-sm leading-[1.2] md:mb-10 md:text-[16px]">
        <SkeletonLine className="w-64" />
      </div>

      <div className="flex flex-col gap-8 xl:flex-row xl:gap-16">
        <div className="w-full max-w-157.5 shrink-0">
          <Skeleton className="min-h-80 sm:min-h-105 md:min-h-132.75" />
          <div className="mt-2.5 flex gap-3 overflow-hidden pb-1 md:gap-4">
            {THUMBNAILS.map((item) => (
              <Skeleton key={item} className="h-36 w-24 shrink-0 md:h-52 md:w-36.25" />
            ))}
          </div>
        </div>

        <div className="w-full flex-1 xl:max-w-130 xl:pt-1">
          <div className="mb-2 text-[16px]">
            <SkeletonLine className="w-24" />
          </div>
          <div className="mb-4 flex items-start justify-between gap-3 text-[22px] leading-[1.2] md:mb-6 md:gap-6 md:text-[24px]">
            <div className="flex-1 md:max-w-[320px]">
              <SkeletonLine className="w-4/5" />
            </div>
            <div className="pt-1 text-[20px] md:text-[24px]">
              <SkeletonLine className="w-18" />
            </div>
          </div>

          <div className="mb-4 max-w-82.5 text-[16px] leading-6">
            <SkeletonLine />
            <SkeletonLine className="w-2/3" />
          </div>

          <div className="mb-4 text-[16px] leading-[1.2]">
            <SkeletonLine className="w-48" />
          </div>
          <Skeleton className="mb-5 h-4 w-24 rounded" />

          <div className="mb-3 flex flex-wrap gap-2">
            {SIZES.map((item) => (
              <Skeleton key={item} className="size-10 rounded-[10px]" />
            ))}
          </div>

          <div className="mb-3 text-[16px] leading-[1.2]">
            <SkeletonLine className="w-16" />
          </div>
          <div className="mb-8 flex flex-wrap gap-4">
            {COLORS.map((item) => (
              <Skeleton key={item} className="mb-[5px] h-24 w-20 md:h-31 md:w-28" />
            ))}
          </div>

          <div className="mb-6 flex w-full flex-col gap-3 sm:mb-8 sm:flex-row sm:flex-wrap sm:gap-4">
            <Skeleton className="h-12 w-full rounded-[10px] sm:w-35" />
            <Skeleton className="h-12 w-full rounded-[10px] sm:w-35" />
          </div>

          <div className="border-t border-black/10">
            {INFO_TABS.map((item) => (
              <div
                key={item}
                className="flex h-[53px] items-center border-b border-black/10 text-[16px]"
              >
                <SkeletonLine className="w-40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}
