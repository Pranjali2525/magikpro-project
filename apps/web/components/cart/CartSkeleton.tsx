export default function CartSkeleton() {
  return (
    <>
      {/* This style block defines the shimmer animation. It's placed here to be self-contained. */}
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
      <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Skeleton */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-slate-200 rounded-md relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                <div className="w-48 h-8 bg-slate-200 rounded-lg relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                <div className="w-8 h-6 bg-slate-200 rounded-full relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 bg-slate-200 rounded-full relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                <div className="h-4 w-64 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
              </div>
            </div>
            <div className="h-11 w-44 bg-slate-200 rounded-xl relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                  <div className="flex gap-4">
                    {/* Image Skeleton */}
                    <div className="w-24 h-24 bg-slate-200 rounded-lg shrink-0 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>

                    <div className="flex flex-1 flex-col">
                      {/* Title & Remove */}
                      <div className="flex justify-between items-start mb-3">
                        <div className="space-y-2 w-3/4">
                          <div className="h-5 w-3/4 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                          <div className="h-4 w-1/4 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                        </div>
                        <div className="h-8 w-8 bg-slate-200 rounded-full relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div> 
                      </div>

                      {/* Bottom Row: Qty & Price */}
                      <div className="flex items-end justify-between mt-auto">
                        <div className="h-8 w-28 bg-slate-200 rounded-full relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                        <div className="h-6 w-20 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary Skeleton */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-24 space-y-6">
                {/* Header */}
                <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
                  <div className="w-6 h-6 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                  <div className="h-6 w-40 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex justify-between">
                      <div className="h-4 w-24 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                      <div className="h-4 w-16 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="border-t border-dashed border-slate-200 pt-4">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1.5">
                      <div className="h-5 w-24 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                      <div className="h-3 w-32 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                    </div>
                    <div className="h-8 w-32 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                  </div>
                </div>

                {/* Shipping Progress */}
                <div className="h-16 bg-slate-100 rounded-xl relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>

                {/* Promo Input */}
                <div className="h-12 bg-slate-100 rounded-xl relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>

                {/* Checkout Button */}
                <div className="h-12 w-full bg-slate-200 rounded-xl relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>

                {/* Features */}
                <div className="space-y-3 pt-6 border-t border-slate-100">
                  <div className="flex items-start gap-3">
                    <div className="w-4 h-4 bg-slate-200 rounded-full shrink-0 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                    <div className="h-4 w-3/4 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-4 h-4 bg-slate-200 rounded-full shrink-0 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                    <div className="h-4 w-5/6 bg-slate-200 rounded relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent"></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}