import React from 'react';

interface RatingBadgeProps {
  rating: number;
  showCount?: boolean;
  reviewCount?: number;
}

export const RatingBadge: React.FC<RatingBadgeProps> = ({ 
  rating, 
  showCount = false, 
  reviewCount = 0 
}) => {
  return (
    <div className="flex items-center gap-1">
      <span className="flex items-center justify-center w-8 h-8 bg-yellow-400 text-white text-sm font-bold rounded">
        {rating.toFixed(1)}
      </span>
      {showCount && (
        <span className="text-sm text-gray-500">({reviewCount})</span>
      )}
    </div>
  );
};
