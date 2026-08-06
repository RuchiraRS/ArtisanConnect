import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Hammer, Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);

  const submitSearch = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const navLinks = [
    { to: '/courses', label: 'Learn' },
    { to: '/products', label: 'Shop' },
    { to: '/exhibitions', label: 'Exhibitions' },
    { to: '/artisans', label: 'Find Artisans' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-parchment/95 backdrop-blur border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <Hammer className="text-madder" size={22} />
          <span className="font-display text-xl font-semibold tracking-tight">ArtisanConnect</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-madder transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="hidden sm:flex items-center relative flex-1 max-w-xs">
          <Search size={16} className="absolute left-3 text-ink/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search crafts, courses, artisans..."
            className="input pl-9 py-1.5 text-sm"
          />
        </form>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative">
            <ShoppingBag size={20} />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-madder text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {items.length}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to={user.role === 'artisan' ? '/dashboard/artisan' : '/dashboard/student'}
                className="btn-outline text-sm py-1.5 px-3"
              >
                <User size={16} /> {user.name.split(' ')[0]}
              </Link>
              <button onClick={logout} className="text-sm text-ink/60 hover:text-madder">
                Log out
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link to="/login" className="text-sm hover:text-madder">
                Log in
              </Link>
              <Link to="/register" className="btn-primary text-sm py-1.5 px-3">
                Join
              </Link>
            </div>
          )}

          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink/10 px-4 py-3 space-y-2 bg-parchment">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block py-1 text-sm font-medium">
              {l.label}
            </Link>
          ))}
          <div className="stitch-divider my-2" />
          {user ? (
            <>
              <Link
                to={user.role === 'artisan' ? '/dashboard/artisan' : '/dashboard/student'}
                onClick={() => setOpen(false)}
                className="block py-1 text-sm"
              >
                My Dashboard
              </Link>
              <button onClick={logout} className="block py-1 text-sm text-madder">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="block py-1 text-sm">
                Log in
              </Link>
              <Link to="/register" onClick={() => setOpen(false)} className="block py-1 text-sm">
                Join as artisan or student
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
