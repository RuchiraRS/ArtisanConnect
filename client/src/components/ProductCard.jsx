import React from 'react';
import { Link } from 'react-router-dom';
import RatingStars from './RatingStars';

export default function ProductCard({ product }) {
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  return (
    <Link to={`/products/${product._id}`} className="card overflow-hidden flex flex-col group">
      <div className="h-44 bg-ink/5 relative overflow-hidden">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink/30 font-display text-sm">
            {product.category}
          </div>
        )}
        {product.isHandmade && <span className="absolute top-2 left-2 stamp bg-white/80">Handmade</span>}
        {product.stock === 0 && (
          <span className="absolute inset-0 bg-black/50 text-white text-sm flex items-center justify-center">
            Sold Out
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <span className="eyebrow">{product.category}</span>
        <h3 className="font-display text-base leading-snug">{product.title}</h3>
        <p className="text-xs text-ink/60">by {product.artisan?.name || 'Artisan'}</p>
        <RatingStars value={product.ratingAvg || 0} count={product.ratingCount || 0} size={12} />
        <div className="mt-auto pt-2 flex items-center gap-2">
          <span className="font-display text-lg text-madder">₹{price}</span>
          {product.discountPrice > 0 && <span className="text-xs text-ink/40 line-through">₹{product.price}</span>}
        </div>
      </div>
    </Link>
  );
}
