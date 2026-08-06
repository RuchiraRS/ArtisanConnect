import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ value = 0, count, size = 14 }) {
  return (
    <span className="inline-flex items-center gap-1 text-ochre">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          fill={i <= Math.round(value) ? 'currentColor' : 'none'}
          strokeWidth={1.5}
        />
      ))}
      {count !== undefined && (
        <span className="text-ink/50 text-xs ml-1">
          {value.toFixed ? value.toFixed(1) : value} ({count})
        </span>
      )}
    </span>
  );
}
