interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
  );
}

export function AddressCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Skeleton className="w-16 h-6" />
          <Skeleton className="w-20 h-6" />
        </div>
        <Skeleton className="w-24 h-8" />
      </div>
      <Skeleton className="w-3/4 h-5 mb-2" />
      <Skeleton className="w-1/2 h-5 mb-2" />
      <Skeleton className="w-2/3 h-5 mb-4" />
      <div className="flex items-center space-x-2">
        <Skeleton className="w-16 h-8" />
        <Skeleton className="w-16 h-8" />
      </div>
    </div>
  );
}