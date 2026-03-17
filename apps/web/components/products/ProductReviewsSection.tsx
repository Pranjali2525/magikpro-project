'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, MessageSquare, Loader2, CheckCircle2, X } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../../lib/context/AuthContext';
import { reviewApi } from '../../lib/api/review';
import { ProductReview, ReviewSummary } from '../../types/review';

interface ProductReviewsSectionProps {
  productId: string;
  brand: string;
  initialRating?: number | string;
  initialReviewCount?: number;
}

const starValues = [1, 2, 3, 4, 5];

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getErrorMessage(error: unknown, fallback: string) {
  if (axios.isAxiosError(error)) {
    return (error.response?.data as { message?: string } | undefined)?.message || fallback;
  }

  return fallback;
}

function getInitials(name: string) {
  const safe = name.trim();
  if (!safe) return 'U';

  const parts = safe.split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] || '';
  const second = parts[1]?.[0] || '';
  return `${first}${second}`.toUpperCase() || 'U';
}

function getAvatarTone(name: string) {
  const palettes = [
    'from-emerald-500 to-teal-500',
    'from-sky-500 to-indigo-500',
    'from-rose-500 to-pink-500',
    'from-orange-500 to-amber-500',
    'from-violet-500 to-fuchsia-500',
  ];

  const code = name
    .split('')
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);

  return palettes[code % palettes.length];
}

export default function ProductReviewsSection({
  productId,
  brand,
  initialRating,
  initialReviewCount,
}: ProductReviewsSectionProps) {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();

  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [summary, setSummary] = useState<ReviewSummary>({
    rating: Number(initialRating || 0),
    reviewCount: Number(initialReviewCount || 0),
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showThankYouModal, setShowThankYouModal] = useState(false);

  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const displayRating = summary.reviewCount > 0 ? summary.rating : 4.5;

  const loadReviews = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');
      const response = await reviewApi.getProductReviews(productId, brand);

      if (response.status === 'success' && response.data) {
        setReviews(response.data.reviews || []);
        setSummary(response.data.summary || { rating: 0, reviewCount: 0 });
        return;
      }

      setErrorMessage(response.message || 'Unable to load reviews');
    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error, 'Unable to load reviews'));
    } finally {
      setIsLoading(false);
    }
  }, [brand, productId]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=${window.location.pathname}`);
      return;
    }

    if (rating < 1 || rating > 5 || comment.trim().length < 5) {
      setErrorMessage('Please select a rating and write at least 5 characters.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage('');
      setSuccessMessage('');

      const response = await reviewApi.submitReview(
        productId,
        {
          rating,
          title: title.trim() || undefined,
          comment: comment.trim(),
        },
        brand
      );

      const data = response.data;
      if (response.status !== 'success' || !data) {
        setErrorMessage(response.message || 'Failed to submit review');
        return;
      }

      const updatedReview = data.review;

      setReviews((prev) => {
        const withoutMine = prev.filter((item) => item.id !== updatedReview.id);
        return [updatedReview, ...withoutMine];
      });
      setSummary(data.summary);
      setSuccessMessage(response.message || 'Review submitted successfully');
      setComment('');
      setTitle('');
      setRating(5);
      setShowThankYouModal(true);
    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error, 'Failed to submit review'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="product-reviews-section" className="mt-14 rounded-3xl border border-emerald-100/70 bg-white/90 p-6 shadow-[0_18px_45px_-32px_rgba(15,118,110,0.4)] sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
          <p className="mt-1 text-sm text-gray-600">
            Real feedback from buyers for this product.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/70 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 shadow-sm">
          <Star size={16} className="fill-amber-400 text-amber-500" />
          <span>{displayRating.toFixed(1)} / 5</span>
          <span className="text-amber-700">({summary.reviewCount} reviews)</span>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-emerald-100/70 bg-linear-to-b from-emerald-50/70 to-white p-5">
          <h3 className="text-lg font-semibold text-gray-900">Write a review</h3>
          <p className="mt-1 text-xs text-gray-600">
            {isAuthenticated
              ? `Logged in as ${user?.name || 'customer'}`
              : 'Login is required to submit a review.'}
          </p>

          <div className="mt-4">
            <label className="text-sm font-medium text-gray-700">Your Rating</label>
            <div className="mt-2 flex items-center gap-1">
              {starValues.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  className="rounded-md p-1 transition hover:bg-amber-100"
                  aria-label={`Rate ${value} stars`}
                >
                  <Star
                    size={20}
                    className={
                      value <= rating
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-gray-300'
                    }
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="review-title" className="text-sm font-medium text-gray-700">
              Title (optional)
            </label>
            <input
              id="review-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={120}
              className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm outline-none ring-emerald-300 transition focus:ring"
              placeholder="Short heading for your review"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="review-comment" className="text-sm font-medium text-gray-700">
              Comment
            </label>
            <textarea
              id="review-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows={4}
              className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm outline-none ring-emerald-300 transition focus:ring"
              placeholder="Tell others about taste, quality, and your experience"
            />
          </div>

          {errorMessage && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{errorMessage}</p>}

          {successMessage && <p className="mt-3 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{successMessage}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300"
          >
            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <MessageSquare size={16} />}
            <span>{isSubmitting ? 'Submitting...' : 'Submit Review'}</span>
          </button>
        </form>

        <div className="space-y-3">
          {isLoading ? (
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
              Loading reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/60 p-5 text-sm text-gray-600">
              No reviews yet. Be the first customer to write one.
            </div>
          ) : (
            reviews.map((review) => (
              <article key={review.id} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-emerald-200 hover:shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br text-xs font-bold text-white ${getAvatarTone(
                        review.userName
                      )}`}
                    >
                      {getInitials(review.userName)}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-900">{review.userName}</p>
                        {user?.id && review.userId && user.id === review.userId && (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                            My Review
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{formatDate(review.createdAt)}</p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                    <Star size={12} className="fill-amber-400 text-amber-500" />
                    <span>{review.rating}</span>
                  </div>
                </div>

                {review.title && (
                  <p className="mt-3 text-sm font-semibold text-gray-800">{review.title}</p>
                )}
                <p className="mt-2 text-sm leading-6 text-gray-600">{review.comment}</p>
              </article>
            ))
          )}
        </div>
      </div>

      {showThankYouModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
          <div className="relative w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowThankYouModal(false)}
              className="absolute right-3 top-3 rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 size={28} className="text-emerald-600" />
            </div>

            <h3 className="mt-4 text-center text-xl font-bold text-gray-900">Thank you for your review</h3>
            <p className="mt-2 text-center text-sm leading-6 text-gray-600">
              Your feedback helps other customers make better decisions.
            </p>

            <button
              type="button"
              onClick={() => setShowThankYouModal(false)}
              className="mt-5 w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
