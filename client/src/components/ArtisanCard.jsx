import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, BadgeCheck } from 'lucide-react';
import RatingStars from './RatingStars';

export default function ArtisanCard({ user, profile }) {
  return (
    <Link to={`/artisans/${user._id}`} className="card p-5 flex gap-4 items-start">
      <div className="w-16 h-16 rounded-full bg-ink/10 shrink-0 overflow-hidden flex items-center justify-center font-display text-xl text-ink/40">
        {user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" /> : user.name?.[0]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <h3 className="font-display text-lg truncate">{user.name}</h3>
          {profile?.verifiedArtisan && <BadgeCheck size={16} className="text-sage shrink-0" />}
        </div>
        <p className="text-sm text-madder font-medium">{profile?.craftSpecialty}</p>
        {profile?.tagline && <p className="text-xs text-ink/60 mt-0.5">{profile.tagline}</p>}
        {user.location?.city && (
          <p className="text-xs text-ink/50 flex items-center gap-1 mt-1">
            <MapPin size={12} /> {user.location.city}{user.location.state ? `, ${user.location.state}` : ''}
          </p>
        )}
        <div className="mt-1.5">
          <RatingStars value={profile?.ratingAvg || 0} count={profile?.ratingCount || 0} size={12} />
        </div>
      </div>
    </Link>
  );
}
