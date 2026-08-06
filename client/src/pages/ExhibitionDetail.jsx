import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CalendarDays, MapPin, Ticket as TicketIcon, Minus, Plus } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function ExhibitionDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [exhibition, setExhibition] = useState(null);
  const [qty, setQty] = useState(1);
  const [booking, setBooking] = useState(false);
  const [participating, setParticipating] = useState(false);

  const load = () => api.get(`/exhibitions/${id}`).then((r) => setExhibition(r.data.data));
  useEffect(() => { load(); }, [id]);

  if (!exhibition) return <div className="max-w-4xl mx-auto px-4 py-16 text-ink/50">Loading exhibition...</div>;

  const seatsLeft = exhibition.totalSeats - exhibition.bookedSeats;

  const bookTicket = async () => {
    if (!user) return navigate('/login', { state: { from: `/exhibitions/${id}` } });
    setBooking(true);
    try {
      await api.post(`/tickets/${id}`, { quantity: qty });
      toast.success('Tickets booked! Check your dashboard.');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  const requestStall = async () => {
    setParticipating(true);
    try {
      await api.post(`/exhibitions/${id}/participate`, {});
      toast.success('Participation request sent to the organizer!');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Request failed');
    } finally {
      setParticipating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-3 gap-10">
      <div className="md:col-span-2 space-y-6">
        <div>
          <span className="eyebrow">{exhibition.category}</span>
          <h1 className="font-display text-3xl mt-1 mb-3">{exhibition.title}</h1>
          <div className="text-sm text-ink/60 space-y-1.5">
            <p className="flex items-center gap-2"><CalendarDays size={14} /> {new Date(exhibition.startDate).toLocaleDateString()} – {new Date(exhibition.endDate).toLocaleDateString()}</p>
            <p className="flex items-center gap-2"><MapPin size={14} /> {exhibition.venueName}, {exhibition.address}</p>
            <p>Organized by {exhibition.organizer?.name}</p>
          </div>
        </div>
        <p className="text-ink/70 text-sm leading-relaxed">{exhibition.description}</p>

        {exhibition.participatingArtisans?.filter((p) => p.status === 'approved').length > 0 && (
          <div>
            <h3 className="font-display text-lg mb-3">Participating Artisans</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {exhibition.participatingArtisans.filter((p) => p.status === 'approved').map((p) => (
                <div key={p.artisan._id} className="card p-3 text-sm">
                  <p className="font-medium">{p.artisan.name}</p>
                  {p.stallNumber && <p className="text-xs text-ink/50">Stall {p.stallNumber}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {user?.role === 'artisan' && (
          <button onClick={requestStall} disabled={participating} className="btn-outline text-sm">
            {participating ? 'Sending request...' : 'Request a Stall at this Exhibition'}
          </button>
        )}
      </div>

      <div className="card p-5 h-fit space-y-4">
        <p className="font-display text-2xl text-madder">
          {exhibition.ticketPrice > 0 ? `₹${exhibition.ticketPrice}` : 'Free'}
        </p>
        <p className="text-xs text-ink/50 flex items-center gap-1"><TicketIcon size={13} /> {seatsLeft} seats remaining</p>

        <div className="flex items-center border border-ink/20 rounded-sm w-fit">
          <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2"><Minus size={14} /></button>
          <span className="px-3 text-sm">{qty}</span>
          <button onClick={() => setQty(Math.min(seatsLeft, qty + 1))} className="p-2"><Plus size={14} /></button>
        </div>

        <button onClick={bookTicket} disabled={booking || seatsLeft === 0} className="btn-primary w-full">
          {seatsLeft === 0 ? 'Sold Out' : booking ? 'Booking...' : `Book ${qty} Ticket(s)`}
        </button>
      </div>
    </div>
  );
}
