export default function OrdersSkeleton() {
  return (
    <div className="space-y-4">
      {/* Stats Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-8">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-4 border border-gray-200 animate-pulse">
            <div className="w-10 h-10 bg-gray-200 rounded-lg mb-2" />
            <div className="h-6 w-12 bg-gray-200 rounded mb-1" />
            <div className="h-3 w-16 bg-gray-200 rounded" />
          </div>
        ))}
      </div>

      {/* Orders List Skeleton */}
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
          <div className="flex justify-between mb-4">
            <div className="space-y-2">
              <div className="h-5 w-32 bg-gray-200 rounded" />
              <div className="h-4 w-24 bg-gray-200 rounded" />
            </div>
            <div className="h-8 w-20 bg-gray-200 rounded" />
          </div>
          <div className="flex space-x-4 mb-4">
            {[...Array(3)].map((_, j) => (
              <div key={j} className="h-12 w-24 bg-gray-200 rounded" />
            ))}
          </div>
          <div className="h-4 w-40 bg-gray-200 rounded" />
        </div>
      ))}
    </div>
  );
}