import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  label: string;
  description?: string;
}

export function StarRating({ rating, onRatingChange, label, description }: StarRatingProps) {
  return (
    <div className="mb-6">
      <div className="mb-2">
        <p className="font-medium text-gray-800">{label}</p>
        {description && (
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        )}
      </div>
      <div className="flex gap-1 md:gap-2 items-center flex-wrap">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange(star)}
            className="focus:outline-none focus:ring-2 focus:ring-blue-400 rounded transition-transform hover:scale-110 p-1"
            aria-label={`Rate ${star} stars`}
          >
            <Star
              className={`w-9 h-9 md:w-10 md:h-10 transition-colors ${
                star <= rating
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-none text-gray-300'
              }`}
            />
          </button>
        ))}
        <span className="ml-2 text-sm text-gray-600 whitespace-nowrap">
          {rating > 0 ? `${rating}/5` : 'Rate (1-5)'}
        </span>
      </div>
    </div>
  );
}