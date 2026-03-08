// src/components/product/ReviewSection.tsx
'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { useToastStore } from '@/store/toast.store';

interface ReviewSectionProps {
  productId: string;
  rating: number;
  count: number;
}

// Mock reviews data - replace with API calls in production
const mockReviews = [
  {
    id: '1',
    userId: 'u1',
    user: { name: 'Sarah M.', avatar: null },
    rating: 5,
    title: 'Absolutely stunning quality',
    body: 'This bag exceeded all my expectations. The leather is incredibly soft yet durable, and the craftsmanship is impeccable. Worth every penny.',
    verified: true,
    createdAt: new Date('2025-01-15'),
  },
  {
    id: '2',
    userId: 'u2',
    user: { name: 'James T.', avatar: null },
    rating: 4,
    title: 'Great bag, minor issues',
    body: 'Love the design and feel of this bag. The leather quality is top-notch. Took off one star because the zipper was a bit stiff at first, but it loosened up after a week.',
    verified: true,
    createdAt: new Date('2025-02-03'),
  },
  {
    id: '3',
    userId: 'u3',
    user: { name: 'Emma L.', avatar: null },
    rating: 5,
    title: 'Perfect everyday bag',
    body: "I've been using this for 3 months and it only looks better with age. The patina is developing beautifully. Highly recommend!",
    verified: false,
    createdAt: new Date('2025-03-01'),
  },
];

const ratingDistribution = [
  { stars: 5, percent: 72 },
  { stars: 4, percent: 18 },
  { stars: 3, percent: 6 },
  { stars: 2, percent: 2 },
  { stars: 1, percent: 2 },
];

export function ReviewSection({ productId, rating, count }: ReviewSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, title: '', body: '' });
  const [hoveredStar, setHoveredStar] = useState(0);
  const { success } = useToastStore();

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, POST to /api/reviews
    success('Review submitted successfully!');
    setShowForm(false);
    setNewReview({ rating: 5, title: '', body: '' });
  };

  return (
    <div className="max-w-3xl">
      {/* Summary */}
      <div className="flex flex-col sm:flex-row gap-8 mb-8 pb-8 border-b border-stone-200 dark:border-stone-800">
        <div className="text-center">
          <p className="font-display text-6xl font-light">{rating.toFixed(1)}</p>
          <div className="flex justify-center gap-0.5 mt-2 mb-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={16}
                className={
                  s <= Math.round(rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-stone-300'
                }
              />
            ))}
          </div>
          <p className="text-sm text-stone-400">{count} reviews</p>
        </div>

        <div className="flex-1 space-y-2">
          {ratingDistribution.map(({ stars, percent }) => (
            <div key={stars} className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={10}
                    className={s <= stars ? 'fill-amber-400 text-amber-400' : 'text-stone-200'}
                  />
                ))}
              </div>
              <div className="flex-1 h-1.5 bg-stone-200 dark:bg-stone-700 rounded-none overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-xs text-stone-400 w-8">{percent}%</span>
            </div>
          ))}
        </div>

        <div className="flex items-center sm:items-start">
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-secondary text-sm"
          >
            Write a Review
          </button>
        </div>
      </div>

      {/* Review Form */}
      {showForm && (
        <form onSubmit={handleSubmitReview} className="mb-8 p-6 card-base">
          <h3 className="font-display text-lg font-semibold mb-4">Write Your Review</h3>

          <div className="mb-4">
            <label className="text-xs uppercase tracking-wide text-stone-500 mb-2 block">
              Rating
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onMouseEnter={() => setHoveredStar(s)}
                  onMouseLeave={() => setHoveredStar(0)}
                  onClick={() => setNewReview((r) => ({ ...r, rating: s }))}
                  className="p-0.5"
                >
                  <Star
                    size={24}
                    className={
                      s <= (hoveredStar || newReview.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-stone-300'
                    }
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="text-xs uppercase tracking-wide text-stone-500 mb-2 block">
              Title
            </label>
            <input
              type="text"
              value={newReview.title}
              onChange={(e) => setNewReview((r) => ({ ...r, title: e.target.value }))}
              placeholder="Summary of your review"
              className="input-base"
            />
          </div>

          <div className="mb-4">
            <label className="text-xs uppercase tracking-wide text-stone-500 mb-2 block">
              Review
            </label>
            <textarea
              rows={4}
              value={newReview.body}
              onChange={(e) => setNewReview((r) => ({ ...r, body: e.target.value }))}
              placeholder="Share your experience..."
              className="input-base resize-none"
              required
            />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="btn-primary">Submit Review</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Reviews list */}
      <div className="space-y-6">
        {mockReviews.map((review) => (
          <div
            key={review.id}
            className="pb-6 border-b border-stone-100 dark:border-stone-800 last:border-0"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center text-sm font-semibold">
                  {review.user.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{review.user.name}</p>
                    {review.verified && (
                      <span className="badge bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-400">
                    {review.createdAt.toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
              <div className="flex gap-0.5 shrink-0">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    className={
                      s <= review.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-stone-300'
                    }
                  />
                ))}
              </div>
            </div>
            {review.title && (
              <p className="font-medium text-sm mb-1">{review.title}</p>
            )}
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {review.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
