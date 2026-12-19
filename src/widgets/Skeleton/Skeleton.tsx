type SkeletonProps = {
  className?: string;
};

export default function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <span
      aria-hidden
      className={`block animate-pulse bg-black/8 motion-reduce:animate-none ${className}`}
    />
  );
}
