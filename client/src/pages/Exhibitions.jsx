import React, { useEffect, useState } from 'react';
import { MapPinned } from 'lucide-react';
import api from '../api/axios';
import ExhibitionCard from '../components/ExhibitionCard';

export default function Exhibitions() {
  const [exhibitions, setExhibitions] = useState([]);
  const [category, setCategory] = useState('');
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = (c) => {
    setLoading(true);
    const query = { upcoming: true };
    if (category) query.category = category;
    if (c) { query.lng = c.lng; query.lat = c.lat; query.radiusKm = 100; }
    api.get('/exhibitions', { params: query }).then((r) => setExhibitions(r.data.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(coords); }, [category]);

  const findNearby = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      const c = { lng: pos.coords.longitude, lat: pos.coords.latitude };
      setCoords(c);
      load(c);
    }, () => alert('Could not access your location.'));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <span className="eyebrow">Meet artisans in person</span>
      <h1 className="font-display text-3xl mt-1 mb-8">Exhibitions & Carnivals</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <select className="input md:max-w-[220px]" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Types</option>
          <option>Exhibition</option>
          <option>Carnival</option>
          <option>Craft Fair</option>
          <option>Workshop Meetup</option>
        </select>
        <button onClick={findNearby} className="btn-ochre text-sm">
          <MapPinned size={16} /> Near me
        </button>
      </div>

      {loading ? (
        <p className="text-ink/50">Loading exhibitions...</p>
      ) : exhibitions.length === 0 ? (
        <p className="text-ink/50">No upcoming exhibitions found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {exhibitions.map((e) => <ExhibitionCard key={e._id} exhibition={e} />)}
        </div>
      )}
    </div>
  );
}
