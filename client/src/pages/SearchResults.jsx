import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import CourseCard from '../components/CourseCard';
import ProductCard from '../components/ProductCard';
import ArtisanCard from '../components/ArtisanCard';
import ExhibitionCard from '../components/ExhibitionCard';

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [results, setResults] = useState({ courses: [], products: [], artisans: [], exhibitions: [] });

  useEffect(() => {
    if (q) api.get('/search', { params: { q } }).then((r) => setResults(r.data.data));
  }, [q]);

  const { courses, products, artisans, exhibitions } = results;
  const total = courses.length + products.length + artisans.length + exhibitions.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-2xl mb-8">Search results for "{q}" ({total})</h1>

      {courses.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-lg mb-4">Courses</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">{courses.map((c) => <CourseCard key={c._id} course={c} />)}</div>
        </div>
      )}
      {products.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-lg mb-4">Products</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>
        </div>
      )}
      {artisans.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-lg mb-4">Artisans</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">{artisans.map((u) => <ArtisanCard key={u._id} user={u} />)}</div>
        </div>
      )}
      {exhibitions.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-lg mb-4">Exhibitions</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">{exhibitions.map((e) => <ExhibitionCard key={e._id} exhibition={e} />)}</div>
        </div>
      )}
      {total === 0 && <p className="text-ink/50">No results found for "{q}".</p>}
    </div>
  );
}
