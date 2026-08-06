import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, ShoppingBag, Tent, MapPinned } from 'lucide-react';
import api from '../api/axios';
import CourseCard from '../components/CourseCard';
import ProductCard from '../components/ProductCard';
import ExhibitionCard from '../components/ExhibitionCard';

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [products, setProducts] = useState([]);
  const [exhibitions, setExhibitions] = useState([]);

  useEffect(() => {
    api.get('/courses?limit=3').then((r) => setCourses(r.data.data)).catch(() => {});
    api.get('/products?limit=4').then((r) => setProducts(r.data.data)).catch(() => {});
    api.get('/exhibitions?upcoming=true&limit=3').then((r) => setExhibitions(r.data.data)).catch(() => {});
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow">A home for local craft</span>
            <h1 className="font-display text-4xl md:text-5xl leading-[1.1] mt-3 mb-5">
              Learn a craft. Buy the real thing. Meet the maker.
            </h1>
            <p className="text-ink/70 text-base md:text-lg mb-8 max-w-lg">
              ArtisanConnect brings verified craftspeople online — teaching live courses, selling handmade
              goods, and hosting exhibitions — so small-scale artisans can reach the audience they deserve.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/courses" className="btn-primary">
                Explore Courses <ArrowRight size={16} />
              </Link>
              <Link to="/register" className="btn-outline">
                Join as an Artisan
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: GraduationCap, label: 'Live & recorded courses', tone: 'bg-madder/10 text-madder' },
              { icon: ShoppingBag, label: 'Handmade marketplace', tone: 'bg-ochre/10 text-ochre' },
              { icon: Tent, label: 'Exhibitions & carnivals', tone: 'bg-sage/10 text-sage' },
              { icon: MapPinned, label: 'Discover nearby artisans', tone: 'bg-clay/10 text-clay' },
            ].map((f) => (
              <div key={f.label} className={`card p-5 flex flex-col gap-3 ${f.tone}`}>
                <f.icon size={26} />
                <p className="text-ink font-medium text-sm">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="eyebrow">Learn from a maker</span>
            <h2 className="font-display text-2xl mt-1">Featured Courses</h2>
          </div>
          <Link to="/courses" className="text-sm font-medium text-madder flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {courses.map((c) => <CourseCard key={c._id} course={c} />)}
          {courses.length === 0 && <p className="text-ink/50 text-sm">No courses published yet — run the seed script to add sample data.</p>}
        </div>
      </section>

      <div className="stitch-divider max-w-7xl mx-auto" />

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="eyebrow">From the workshop</span>
            <h2 className="font-display text-2xl mt-1">Handmade Marketplace</h2>
          </div>
          <Link to="/products" className="text-sm font-medium text-madder flex items-center gap-1">
            Shop all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
          {products.length === 0 && <p className="text-ink/50 text-sm">No products listed yet.</p>}
        </div>
      </section>

      <div className="stitch-divider max-w-7xl mx-auto" />

      {/* EXHIBITIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="eyebrow">Meet artisans in person</span>
            <h2 className="font-display text-2xl mt-1">Upcoming Exhibitions & Carnivals</h2>
          </div>
          <Link to="/exhibitions" className="text-sm font-medium text-madder flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {exhibitions.map((e) => <ExhibitionCard key={e._id} exhibition={e} />)}
          {exhibitions.length === 0 && <p className="text-ink/50 text-sm">No exhibitions scheduled yet.</p>}
        </div>
      </section>
    </div>
  );
}
