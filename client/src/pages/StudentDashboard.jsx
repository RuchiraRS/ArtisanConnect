import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const TABS = ['My Courses', 'My Orders', 'My Tickets'];

export default function StudentDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('My Courses');
  const [enrollments, setEnrollments] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    api.get('/enrollments/mine').then((r) => setEnrollments(r.data.data));
    api.get('/orders/mine').then((r) => setOrders(r.data.data));
    api.get('/tickets/mine').then((r) => setTickets(r.data.data));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <span className="eyebrow">Your journey</span>
      <h1 className="font-display text-3xl mt-1 mb-8">Hi, {user.name.split(' ')[0]}</h1>

      <div className="flex gap-2 mb-8 border-b border-ink/10 overflow-x-auto">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 ${tab === t ? 'border-madder text-madder' : 'border-transparent text-ink/50'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'My Courses' && (
        <div className="space-y-3">
          {enrollments.map((e) => (
            <div key={e._id} className="card p-4 flex items-center justify-between">
              <div>
                <Link to={`/courses/${e.course._id}`} className="font-medium text-sm hover:text-madder">{e.course.title}</Link>
                <p className="text-xs text-ink/50">by {e.course.artisan?.name} · {e.status}</p>
                <div className="w-48 h-1.5 bg-ink/10 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-sage" style={{ width: `${e.progressPercent}%` }} />
                </div>
              </div>
              <span className="text-xs text-ink/50">{e.progressPercent}%</span>
            </div>
          ))}
          {enrollments.length === 0 && <p className="text-sm text-ink/50">You haven't enrolled in any courses yet. <Link to="/courses" className="text-madder">Browse courses</Link></p>}
        </div>
      )}

      {tab === 'My Orders' && (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o._id} className="card p-4">
              <p className="text-xs text-ink/50 mb-2">Order #{o._id.slice(-6)} · {new Date(o.createdAt).toLocaleDateString()} · <span className="font-medium text-ink">{o.orderStatus}</span></p>
              {o.items.map((it, i) => <p key={i} className="text-sm">{it.title} × {it.quantity} — ₹{it.price * it.quantity}</p>)}
              <p className="text-sm font-medium mt-2">Total: ₹{o.totalAmount}</p>
            </div>
          ))}
          {orders.length === 0 && <p className="text-sm text-ink/50">No orders yet. <Link to="/products" className="text-madder">Shop handmade products</Link></p>}
        </div>
      )}

      {tab === 'My Tickets' && (
        <div className="space-y-3">
          {tickets.map((t) => (
            <div key={t._id} className="card p-4 flex items-center justify-between">
              <div>
                <Link to={`/exhibitions/${t.exhibition._id}`} className="font-medium text-sm hover:text-madder">{t.exhibition.title}</Link>
                <p className="text-xs text-ink/50">{t.exhibition.venueName} · {new Date(t.exhibition.startDate).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="stamp">{t.ticketCode}</p>
                <p className="text-xs text-ink/50 mt-1">{t.quantity} ticket(s)</p>
              </div>
            </div>
          ))}
          {tickets.length === 0 && <p className="text-sm text-ink/50">No tickets booked yet. <Link to="/exhibitions" className="text-madder">Explore exhibitions</Link></p>}
        </div>
      )}
    </div>
  );
}
