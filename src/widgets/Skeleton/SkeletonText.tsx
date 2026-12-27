type SkeletonTextProps = {
  children: string;
};

export default function SkeletonText({ children }: SkeletonTextProps) {
  return (
    <span
      aria-hidden
      className="animate-pulse rounded bg-black/8 box-decoration-clone text-transparent select-none motion-reduce:animate-none"
    >
      {children}
    </span>
  );
}
