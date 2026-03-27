"use client";

import { useState, useEffect } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { BrandProvider, useBrands } from "../../contexts/BrandContext";
import { reviewService } from "@/services/review.service";
import { Search, Star, Trash2 } from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";

// Types
interface Review {
  _id: string;
  userName: string;
  rating: number;
  title?: string;
  comment: string;
  topReviewOrder?: number;
  createdAt: string;
  productId: { _id: string; name: string };
}

function ReviewsContent() {
  const { brands } = useBrands();
  const [activeBrandId, setActiveBrandId] = useState<string>("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pagination & Search
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  // Delete Confirm
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (brands.length > 0 && !activeBrandId) {
      setActiveBrandId(brands[0]._id);
    }
  }, [brands, activeBrandId]);

  useEffect(() => {
    if (activeBrandId) {
      fetchReviews();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBrandId, page, search]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const response = await reviewService.getReviews(activeBrandId, page, 10, search);
      if (response.status === 'success') {
        setReviews(response.data.reviews);
        setTotalPages(response.data.pagination.totalPages);
      } else {
        setError(response.message || "Failed to fetch reviews");
      }
    } catch (err) {
      setError("Error fetching reviews");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      const resp = await reviewService.deleteReview(deleteId, activeBrandId);
      if (resp.status === 'success') {
        fetchReviews();
      } else {
        alert(resp.message);
      }
    } catch (err) {
      alert("Error deleting review");
    } finally {
      setDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setDeleteId(null);
  };

  const handleUpdateOrder = async (id: string, orderStr: string) => {
    const val = orderStr === "" ? null : parseInt(orderStr, 10);
    try {
      const resp = await reviewService.updateTopOrder(id, activeBrandId, val);
      if (resp.status === 'success') {
        fetchReviews();
      } else {
        alert(resp.message);
      }
    } catch (err) {
      alert("Error updating order");
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Reviews</h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage customer reviews and select Top 10 for the homepage.
            </p>
          </div>
        </div>

        {/* Brand Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100/80 backdrop-blur-md rounded-2xl border border-slate-200/60 w-fit shadow-xs">
          {brands.map((brand) => (
            <button
              key={brand._id}
              onClick={() => { setActiveBrandId(brand._id); setPage(1); }}
              className={`
                relative flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-blue-500/20 select-none
                ${activeBrandId === brand._id ? "text-slate-800 bg-white shadow-sm border border-slate-200/50" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"}
              `}
            >
              <span className="relative z-10 flex items-center justify-center w-5 h-5">
                {brand.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                ) : (
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    brand.name.toLowerCase().includes('magik') 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'bg-emerald-100 text-emerald-600'
                  }`}>
                    {brand.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </span>
              <span className="relative z-10">{brand.name}</span>
            </button>
          ))}
        </div>

        {/* Filters & Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="relative w-full sm:w-96 group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search reviews..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
            />
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm">{error}</div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Reviewer</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Rating & Comment</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Top 10 Order</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {reviews.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center justify-center text-slate-500">
                          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <Star className="w-8 h-8 text-slate-400" />
                          </div>
                          <p className="text-lg font-medium text-slate-900">No reviews found</p>
                          <p className="text-sm mt-1">Try adjusting your search or switching brands.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    reviews.map((review) => (
                      <tr key={review._id} className="hover:bg-slate-50/80 transition-colors duration-150 group">
                        <td className="px-6 py-4 align-top whitespace-nowrap">
                          <div className="text-sm font-semibold text-slate-900">{review.productId?.name}</div>
                        </td>
                        <td className="px-6 py-4 align-top whitespace-nowrap">
                          <div className="text-sm font-semibold text-slate-900">{review.userName}</div>
                          <div className="text-xs text-slate-400 mt-0.5 font-mono">{new Date(review.createdAt).toLocaleDateString()}</div>
                        </td>
                        <td className="px-6 py-4 align-top max-w-md">
                          <div className="flex items-center space-x-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} className={i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} />
                            ))}
                          </div>
                          {review.title && <p className="text-sm font-semibold text-slate-900 mb-1">{review.title}</p>}
                          <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">{review.comment}</p>
                        </td>
                        <td className="px-6 py-4 align-top whitespace-nowrap">
                           <select 
                             className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 transition-colors cursor-pointer hover:bg-slate-100"
                             value={review.topReviewOrder || ""}
                             onChange={(e) => handleUpdateOrder(review._id, e.target.value)}
                           >
                             <option value="">Unassigned</option>
                             {[1,2,3,4,5,6,7,8,9,10].map(n => (
                               <option key={n} value={n}>{n}</option>
                             ))}
                           </select>
                        </td>
                        <td className="px-6 py-4 align-top text-right whitespace-nowrap">
                          <div className="flex items-center justify-end">
                            <button
                              onClick={() => handleDeleteClick(review._id)}
                              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Review"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
             <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
             <button
               onClick={() => setPage(p => Math.max(1, p - 1))}
               disabled={page === 1}
               className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
             >
               Previous
             </button>
             <span className="text-sm font-medium text-slate-600">
               Page <span className="text-slate-900">{page}</span> of <span className="text-slate-900">{totalPages}</span>
             </span>
             <button
               onClick={() => setPage(p => Math.min(totalPages, p + 1))}
               disabled={page === totalPages}
               className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
             >
               Next
             </button>
           </div>
          )}
        </div>

        <ConfirmDialog
          isOpen={!!deleteId}
          title="Delete Review"
          message="Are you sure you want to delete this review?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      </div>
    </Layout>
  );
}

export default function ReviewsPage() {
  return (
    <ProtectedRoute>
      <BrandProvider>
        <ReviewsContent />
      </BrandProvider>
    </ProtectedRoute>
  );
}
