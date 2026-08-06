import React from 'react';
import { Link } from 'react-router-dom';
import { Hammer } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink text-parchment/80 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <Hammer size={20} className="text-clay" />
            <span className="font-display text-lg text-parchment">ArtisanConnect</span>
          </div>
          <p className="text-sm text-parchment/60">
            A marketplace and learning studio for local artisans — teach a craft, sell your work, and meet your
            audience at exhibitions near them.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-parchment mb-3 eyebrow">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/courses" className="hover:text-clay">Courses</Link></li>
            <li><Link to="/products" className="hover:text-clay">Marketplace</Link></li>
            <li><Link to="/exhibitions" className="hover:text-clay">Exhibitions & Carnivals</Link></li>
            <li><Link to="/artisans" className="hover:text-clay">Find Artisans Nearby</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-parchment mb-3 eyebrow">For Artisans</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/register" className="hover:text-clay">Become an Artisan</Link></li>
            <li><Link to="/dashboard/artisan" className="hover:text-clay">Artisan Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-parchment mb-3 eyebrow">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>Made for local craftsmen &amp; small-scale artisans</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-parchment/10 text-center text-xs text-parchment/40 py-4">
        © {new Date().getFullYear()} ArtisanConnect. Handmade with care.
      </div>
    </footer>
  );
}
