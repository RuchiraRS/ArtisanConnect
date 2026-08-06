import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['Pottery', 'Textiles', 'Jewellery', 'Home Decor', 'Wood Craft', 'Paintings', 'Leather Goods', 'Bamboo & Cane', 'Other'];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const query = {};
    if (category) query.category = category;
    if (search) query.search = search;
    api.get('/products', { params: query }).then((r) => setProducts(r.data.data)).finally(() => setLoading(false));
  }, [category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <span className="eyebrow">Buy the real thing</span>
      <h1 className="font-display text-3xl mt-1 mb-8">Handmade Marketplace</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input className="input md:max-w-xs" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input md:max-w-[220px]" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <p className="text-ink/50">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-ink/50">No products match your filters yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
