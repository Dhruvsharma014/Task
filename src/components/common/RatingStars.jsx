import React from 'react';
import { Star } from 'lucide-react';

export const RatingStars = ({
  rating = 5,
  maxStars = 5,
  size = 14,
  showValue = false,
  reviewCount = null,
}) => {
  return (
    <div className="flex items-center space-x-1 select-none">
      <div className="flex items-center space-x-0.5">
        {[...Array(maxStars)].map((_, index) => {
          const isFilled = index < Math.floor(rating);
          const isHalf = index === Math.floor(rating) && rating % 1 >= 0.5;

          return (
            <Star
              key={index}
              size={size}
              className={`${
                isFilled || isHalf
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-slate-200 text-slate-200'
              }`}
            />
          );
        })}
      </div>

      {showValue && (
        <span className="text-xs font-bold text-slate-700 ml-1">
          {rating.toFixed(1)}
        </span>
      )}

      {reviewCount !== null && (
        <span className="text-[11px] text-slate-400 ml-0.5 font-medium">
          ({reviewCount})
        </span>
      )}
    </div>
  );
};

export default RatingStars;
