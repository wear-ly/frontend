import Skeleton from '@/widgets/Skeleton/Skeleton';

type SkeletonLineProps = {
  className?: string;
};

export default function SkeletonLine({ className = 'w-full' }: SkeletonLineProps) {
  return (
    <span aria-hidden className="flex h-[1lh] items-center">
      <Skeleton className={`h-[0.75em] max-w-full rounded ${className}`} />
    </span>
  );
}
