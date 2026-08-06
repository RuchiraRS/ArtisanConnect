import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const CRAFTS = ['Pottery', 'Weaving & Textiles', 'Wood Carving', 'Jewellery Making', 'Painting', 'Embroidery', 'Metal Craft', 'Leather Craft', 'Bamboo & Cane', 'Other'];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'student', craftSpecialty: 'Pottery' });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await register(form);
      toast.success(`Welcome to ArtisanConnect, ${user.name.split(' ')[0]}!`);
      navigate(user.role === 'artisan' ? '/dashboard/artisan' : '/dashboard/student');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <span className="eyebrow">Join the studio</span>
      <h1 className="font-display text-3xl mt-1 mb-6">Create your account</h1>

      <div className="flex gap-2 mb-6">
        {['student', 'artisan'].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setForm({ ...form, role: r })}
            className={`flex-1 py-2.5 rounded-sm text-sm font-medium border transition-colors ${
              form.role === r ? 'bg-madder text-parchment border-madder' : 'border-ink/20 text-ink/70'
            }`}
          >
            {r === 'student' ? 'Student / Customer' : 'Artisan / Craftsman'}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="card p-6 space-y-4">
        <div>
          <label className="label">Full name</label>
          <input required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="label">Email</label>
          <input type="email" required className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="label">Phone</label>
          <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" required minLength={6} className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>

        {form.role === 'artisan' && (
          <div>
            <label className="label">Your craft specialty</label>
            <select className="input" value={form.craftSpecialty} onChange={(e) => setForm({ ...form, craftSpecialty: e.target.value })}>
              {CRAFTS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        )}

        <button disabled={loading} className="btn-primary w-full">
          {loading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>
      <p className="text-sm text-center mt-4 text-ink/60">
        Already have an account? <Link to="/login" className="text-madder font-medium">Log in</Link>
      </p>
    </div>
  );
}
