export default function WishlistSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-200">
      <div className="animate-pulse">
        {/* Image Area */}
        <div className="relative aspect-square bg-gray-200">
          {/* Title placeholder inside image area */}
          <div className="absolute bottom-4 left-4 right-4 h-5 bg-gray-300/70 rounded-md" />
        </div>

        {/* Content Area */}
        <div className="p-4 space-y-4">
          {/* Price and Stock */}
          <div className="flex items-center justify-between">
            <div className="h-7 w-24 bg-gray-200 rounded-md" />
            <div className="h-4 w-16 bg-gray-200 rounded-md" />
          </div>
  
          {/* Date */}
          <div className="h-3 w-28 bg-gray-200 rounded-md" />
  
          {/* Button */}
          <div className="h-10 w-full bg-gray-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
}