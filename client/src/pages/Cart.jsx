import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { items, removeItem, updateQuantity, totalAmount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const goToCheckout = () => {
    if (!user) return navigate('/login', { state: { from: '/checkout' } });
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl mb-3">Your cart is empty</h1>
        <Link to="/products" className="btn-primary inline-flex">Browse the Marketplace</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-3xl mb-8">Your Cart</h1>
      <div className="space-y-4">
        {items.map(({ product, quantity }) => {
          const price = product.discountPrice > 0 ? product.discountPrice : product.price;
          return (
            <div key={product._id} className="card p-4 flex gap-4 items-center">
              <div className="w-20 h-20 bg-ink/5 rounded-sm overflow-hidden shrink-0">
                {product.images?.[0] && <img src={product.images[0]} className="w-full h-full object-cover" alt={product.title} />}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{product.title}</p>
                <p className="text-madder text-sm">₹{price}</p>
              </div>
              <div className="flex items-center border border-ink/20 rounded-sm">
                <button onClick={() => updateQuantity(product._id, Math.max(1, quantity - 1))} className="p-1.5"><Minus size={12} /></button>
                <span className="px-2 text-sm">{quantity}</span>
                <button onClick={() => updateQuantity(product._id, quantity + 1)} className="p-1.5"><Plus size={12} /></button>
              </div>
              <button onClick={() => removeItem(product._id)} className="text-ink/40 hover:text-madder">
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="card p-5 mt-8 flex items-center justify-between">
        <span className="font-display text-xl">Total: ₹{totalAmount}</span>
        <button onClick={goToCheckout} className="btn-primary">Proceed to Checkout</button>
      </div>
    </div>
  );
}
