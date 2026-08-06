import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Minus, Plus } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import RatingStars from '../components/RatingStars';
import StarInput from '../components/StarInput';

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  const load = () => {
    api.get(`/products/${id}`).then((r) => setProduct(r.data.data));
    api.get(`/reviews/Product/${id}`).then((r) => setReviews(r.data.data));
  };

  useEffect(() => { load(); }, [id]);

  if (!product) return <div className="max-w-5xl mx-auto px-4 py-16 text-ink/50">Loading product...</div>;

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reviews', { targetType: 'Product', targetId: id, ...reviewForm });
      toast.success('Review submitted!');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-10">
      <div className="h-96 bg-ink/5 rounded-sm overflow-hidden">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink/30 font-display">{product.category}</div>
        )}
      </div>

      <div>
        <span className="eyebrow">{product.category}</span>
        <h1 className="font-display text-3xl mt-1 mb-2">{product.title}</h1>
        <Link to={`/artisans/${product.artisan._id}`} className="text-madder font-medium text-sm">
          by {product.artisan.name}
        </Link>
        <div className="mt-2"><RatingStars value={product.ratingAvg} count={product.ratingCount} /></div>

        <div className="flex items-center gap-2 mt-4">
          <span className="font-display text-2xl text-madder">₹{price}</span>
          {product.discountPrice > 0 && <span className="text-sm text-ink/40 line-through">₹{product.price}</span>}
        </div>

        <p className="text-ink/70 text-sm mt-4 leading-relaxed">{product.description}</p>

        {product.materials?.length > 0 && (
          <p className="text-xs text-ink/50 mt-3">Materials: {product.materials.join(', ')}</p>
        )}
        <p className="text-xs text-ink/50 mt-1">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>

        <div className="flex items-center gap-4 mt-6">
          <div className="flex items-center border border-ink/20 rounded-sm">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2"><Minus size={14} /></button>
            <span className="px-3 text-sm">{qty}</span>
            <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="p-2"><Plus size={14} /></button>
          </div>
          <button
            disabled={product.stock === 0}
            onClick={() => { addItem(product, qty); toast.success('Added to cart'); }}
            className="btn-primary flex-1"
          >
            Add to Cart
          </button>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-lg mb-3">Customer Reviews</h3>
          {user && (
            <form onSubmit={submitReview} className="card p-4 mb-4 space-y-3">
              <StarInput value={reviewForm.rating} onChange={(v) => setReviewForm({ ...reviewForm, rating: v })} />
              <textarea
                className="input"
                rows={2}
                placeholder="How was the product?"
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              />
              <button className="btn-secondary text-sm">Submit Review</button>
            </form>
          )}
          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r._id} className="card p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{r.user?.name}</span>
                  <RatingStars value={r.rating} size={12} />
                </div>
                <p className="text-sm text-ink/70">{r.comment}</p>
              </div>
            ))}
            {reviews.length === 0 && <p className="text-sm text-ink/50">No reviews yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
