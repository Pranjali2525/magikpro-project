export default function TrackOrderSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="animate-pulse space-y-6">
        {/* Header */}
        <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto" />
        <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto" />

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4" />
          <div className="h-14 bg-gray-200 rounded-xl" />
          <div className="h-14 bg-gray-200 rounded-xl" />
        </div>

        {/* Button */}
        <div className="h-14 bg-gray-200 rounded-xl" />
      </div>
    </div>
  );
}