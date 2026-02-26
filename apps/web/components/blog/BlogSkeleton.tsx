export default function BlogSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
      {/* Image */}
      <div className="aspect-video bg-gray-200" />

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Meta */}
        <div className="flex space-x-4">
          <div className="h-4 w-24 bg-gray-200 rounded" />
          <div className="h-4 w-20 bg-gray-200 rounded" />
        </div>

        {/* Title */}
        <div className="h-6 w-3/4 bg-gray-200 rounded" />
        <div className="h-6 w-1/2 bg-gray-200 rounded" />

        {/* Excerpt */}
        <div className="space-y-2">
          <div className="h-4 w-full bg-gray-200 rounded" />
          <div className="h-4 w-5/6 bg-gray-200 rounded" />
          <div className="h-4 w-4/6 bg-gray-200 rounded" />
        </div>

        {/* Read More */}
        <div className="h-4 w-24 bg-gray-200 rounded" />
      </div>
    </div>
  );
}