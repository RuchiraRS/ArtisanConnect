import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Ticket } from 'lucide-react';

export default function ExhibitionCard({ exhibition }) {
  const seatsLeft = exhibition.totalSeats - exhibition.bookedSeats;
  return (
    <Link to={`/exhibitions/${exhibition._id}`} className="card overflow-hidden flex flex-col group">
      <div className="h-40 bg-sage/10 relative overflow-hidden">
        {exhibition.coverImage ? (
          <img src={exhibition.coverImage} alt={exhibition.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sage/60 font-display text-sm">
            {exhibition.category}
          </div>
        )}
        <span className="absolute top-2 left-2 stamp bg-white/80 border-sage text-sage">{exhibition.category}</span>
      </div>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h3 className="font-display text-lg leading-snug">{exhibition.title}</h3>
        <p className="text-xs text-ink/60 flex items-center gap-1">
          <CalendarDays size={13} /> {new Date(exhibition.startDate).toLocaleDateString()} – {new Date(exhibition.endDate).toLocaleDateString()}
        </p>
        <p className="text-xs text-ink/60 flex items-center gap-1">
          <MapPin size={13} /> {exhibition.venueName}
        </p>
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="font-display text-base text-madder">
            {exhibition.ticketPrice > 0 ? `₹${exhibition.ticketPrice}/ticket` : 'Free Entry'}
          </span>
          <span className="text-xs text-ink/50 flex items-center gap-1">
            <Ticket size={13} /> {seatsLeft} seats left
          </span>
        </div>
      </div>
    </Link>
  );
}
