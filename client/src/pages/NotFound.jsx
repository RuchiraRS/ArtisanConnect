import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <span className="eyebrow">Lost the thread</span>
      <h1 className="font-display text-4xl mt-2 mb-4">404</h1>
      <p className="text-ink/60 mb-6">This page doesn't exist — maybe it was never carved.</p>
      <Link to="/" className="btn-primary inline-flex">Back to Home</Link>
    </div>
  );
}
