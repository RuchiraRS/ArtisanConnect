import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, BadgeCheck, Instagram, Facebook, Globe } from 'lucide-react';
import api from '../api/axios';
import CourseCard from '../components/CourseCard';
import ProductCard from '../components/ProductCard';
import RatingStars from '../components/RatingStars';

export default function ArtisanProfile() {
  const { userId } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get(`/artisans/${userId}`).then((r) => setData(r.data.data));
  }, [userId]);

  if (!data) return <div className="max-w-5xl mx-auto px-4 py-16 text-ink/50">Loading profile...</div>;

  const { user, profile, courses, products } = data;

  return (
    <div>
      <div className="bg-ink text-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 flex flex-col sm:flex-row gap-6 items-start">
          <div className="w-24 h-24 rounded-full bg-parchment/10 shrink-0 overflow-hidden flex items-center justify-center font-display text-3xl">
            {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} /> : user.name[0]}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-3xl">{user.name}</h1>
              {profile?.verifiedArtisan && <BadgeCheck size={22} className="text-sage" />}
            </div>
            <p className="text-clay font-medium mt-1">{profile?.craftSpecialty} {profile?.experienceYears ? `· ${profile.experienceYears} yrs experience` : ''}</p>
            {profile?.tagline && <p className="text-parchment/70 text-sm mt-1">{profile.tagline}</p>}
            {user.location?.city && (
              <p className="text-parchment/60 text-xs flex items-center gap-1 mt-2">
                <MapPin size={12} /> {user.location.city}{user.location.state ? `, ${user.location.state}` : ''}
              </p>
            )}
            <div className="mt-2"><RatingStars value={profile?.ratingAvg || 0} count={profile?.ratingCount || 0} /></div>
            <div className="flex gap-3 mt-3">
              {profile?.socialLinks?.instagram && <a href={profile.socialLinks.instagram} target="_blank" rel="noreferrer"><Instagram size={18} /></a>}
              {profile?.socialLinks?.facebook && <a href={profile.socialLinks.facebook} target="_blank" rel="noreferrer"><Facebook size={18} /></a>}
              {profile?.socialLinks?.website && <a href={profile.socialLinks.website} target="_blank" rel="noreferrer"><Globe size={18} /></a>}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {profile?.story && (
          <div>
            <h2 className="font-display text-xl mb-2">My Craft Journey</h2>
            <p className="text-ink/70 text-sm leading-relaxed">{profile.story}</p>
          </div>
        )}

        <div>
          <h2 className="font-display text-xl mb-4">Courses by {user.name.split(' ')[0]}</h2>
          {courses.length ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {courses.map((c) => <CourseCard key={c._id} course={c} />)}
            </div>
          ) : <p className="text-sm text-ink/50">No published courses yet.</p>}
        </div>

        <div>
          <h2 className="font-display text-xl mb-4">Products by {user.name.split(' ')[0]}</h2>
          {products.length ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {products.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          ) : <p className="text-sm text-ink/50">No products listed yet.</p>}
        </div>
      </div>
    </div>
  );
}
