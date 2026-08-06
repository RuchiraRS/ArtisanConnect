import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ fullName: '', phone: '', addressLine: '', city: '', state: '', pincode: '' });
  const [paymentMethod, setPaymentMethod] = useState('mock');
  const [placing, setPlacing] = useState(false);

  const placeOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    try {
      await api.post('/orders', {
        items: items.map((i) => ({ product: i.product._id, quantity: i.quantity })),
        shippingAddress: address,
        paymentMethod,
      });
      toast.success('Order placed successfully!');
      clearCart();
      navigate('/dashboard/student');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-3xl mb-8">Checkout</h1>
      <form onSubmit={placeOrder} className="card p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Full name</label>
            <input required className="input" value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} />
          </div>
          <div>
            <label className="label">Phone</label>
            <input required className="input" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="label">Address</label>
          <input required className="input" value={address.addressLine} onChange={(e) => setAddress({ ...address, addressLine: e.target.value })} />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="label">City</label>
            <input required className="input" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
          </div>
          <div>
            <label className="label">State</label>
            <input required className="input" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
          </div>
          <div>
            <label className="label">Pincode</label>
            <input required className="input" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="label">Payment method</label>
          <div className="flex gap-2">
            {['mock', 'upi', 'cod'].map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setPaymentMethod(m)}
                className={`flex-1 py-2 rounded-sm text-sm border ${paymentMethod === m ? 'bg-madder text-parchment border-madder' : 'border-ink/20'}`}
              >
                {m === 'mock' ? 'Card (Demo)' : m.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="stitch-divider" />
        <div className="flex items-center justify-between font-display text-xl">
          <span>Total</span>
          <span>₹{totalAmount}</span>
        </div>

        <button disabled={placing} className="btn-primary w-full">{placing ? 'Placing order...' : 'Place Order'}</button>
      </form>
    </div>
  );
}
