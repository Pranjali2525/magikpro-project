export default function WishlistSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 animate-pulse">
      {/* Image */}
      <div className="aspect-square bg-gray-200" />

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="h-5 w-3/4 bg-gray-200 rounded" />
        <div className="h-5 w-1/2 bg-gray-200 rounded" />

        {/* Price and Stock */}
        <div className="flex items-center justify-between">
          <div className="h-6 w-20 bg-gray-200 rounded" />
          <div className="h-5 w-16 bg-gray-200 rounded-full" />
        </div>

        {/* Date */}
        <div className="h-3 w-24 bg-gray-200 rounded" />

        {/* Buttons */}
        <div className="flex space-x-2">
          <div className="h-9 flex-1 bg-gray-200 rounded" />
          <div className="h-9 w-16 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
}