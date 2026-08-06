import React, { useState } from 'react';
import { Star } from 'lucide-react';

export default function StarInput({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="inline-flex gap-1 text-ochre">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          type="button"
          key={i}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(i)}
        >
          <Star size={22} fill={i <= (hover || value) ? 'currentColor' : 'none'} strokeWidth={1.5} />
        </button>
      ))}
    </div>
  );
}
