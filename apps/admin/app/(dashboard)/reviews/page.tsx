"use client";

import { useState, useEffect } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { BrandProvider, useBrands } from "../../contexts/BrandContext";
import { reviewService } from "@/services/review.service";
import { Search, Star, Trash2 } from "lucide-react";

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

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      const resp = await reviewService.deleteReview(id, activeBrandId);
      if (resp.status === 'success') {
        fetchReviews();
      } else {
        alert(resp.message);
      }
    } catch (err) {
      alert("Error deleting review");
    }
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
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Reviews</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage customer reviews and select Top 10 for the homepage.
            </p>
          </div>
        </div>

        {/* Brand Tabs */}
        <div className="flex space-x-1 border-b border-gray-200">
          {brands.map((brand) => (
            <button
              key={brand._id}
              onClick={() => { setActiveBrandId(brand._id); setPage(1); }}
              className={`px-4 py-2 border-b-2 font-medium text-sm transition-colors ${
                activeBrandId === brand._id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {brand.name}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search reviews..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>
        )}

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Product</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Reviewer</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Rating/Comment</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Top 10 Order (1-10)</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {reviews.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-gray-500 text-sm">
                        No reviews found.
                      </td>
                    </tr>
                  ) : (
                    reviews.map((review) => (
                      <tr key={review._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-gray-900">{review.productId?.name}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-900 font-medium">{review.userName}</p>
                          <p className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</p>
                        </td>
                        <td className="px-6 py-4 max-w-xs">
                          <div className="flex items-center space-x-1 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
                            ))}
                          </div>
                          <p className="text-sm font-medium text-gray-900 line-clamp-1">{review.title}</p>
                          <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{review.comment}</p>
                        </td>
                        <td className="px-6 py-4">
                           <select 
                             className="border border-gray-300 text-sm rounded-md shadow-sm p-1.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                             value={review.topReviewOrder || ""}
                             onChange={(e) => handleUpdateOrder(review._id, e.target.value)}
                           >
                             <option value="">None</option>
                             {[1,2,3,4,5,6,7,8,9,10].map(n => (
                               <option key={n} value={n}>{n}</option>
                             ))}
                           </select>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDelete(review._id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Review"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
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
             <div className="flex justify-between items-center px-6 py-4 border-t border-gray-200">
             <button
               onClick={() => setPage(p => Math.max(1, p - 1))}
               disabled={page === 1}
               className="px-4 py-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 disabled:opacity-50"
             >
               Previous
             </button>
             <span className="text-sm text-gray-600">
               Page {page} of {totalPages}
             </span>
             <button
               onClick={() => setPage(p => Math.min(totalPages, p + 1))}
               disabled={page === totalPages}
               className="px-4 py-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 disabled:opacity-50"
             >
               Next
             </button>
           </div>
          )}
        </div>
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
