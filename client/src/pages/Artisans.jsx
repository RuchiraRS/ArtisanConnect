import React, { useEffect, useState } from 'react';
import { MapPinned } from 'lucide-react';
import api from '../api/axios';
import ArtisanCard from '../components/ArtisanCard';

const CRAFTS = ['Pottery', 'Weaving & Textiles', 'Wood Carving', 'Jewellery Making', 'Painting', 'Embroidery', 'Metal Craft', 'Leather Craft', 'Bamboo & Cane', 'Other'];

export default function Artisans() {
  const [artisans, setArtisans] = useState([]);
  const [craft, setCraft] = useState('');
  const [city, setCity] = useState('');
  const [nearbyCoords, setNearbyCoords] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = (coords) => {
    setLoading(true);
    const query = {};
    if (craft) query.craft = craft;
    if (city) query.city = city;
    if (coords) {
      query.lng = coords.lng;
      query.lat = coords.lat;
      query.radiusKm = 50;
    }
    api.get('/artisans', { params: query }).then((r) => setArtisans(r.data.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(nearbyCoords); }, [craft, city]);

  const findNearby = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lng: pos.coords.longitude, lat: pos.coords.latitude };
        setNearbyCoords(coords);
        load(coords);
      },
      () => alert('Could not access your location.')
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <span className="eyebrow">Discover the makers</span>
      <h1 className="font-display text-3xl mt-1 mb-8">Find Artisans & Craftsmen</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <select className="input md:max-w-[220px]" value={craft} onChange={(e) => setCraft(e.target.value)}>
          <option value="">All Crafts</option>
          {CRAFTS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className="input md:max-w-xs" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
        <button onClick={findNearby} className="btn-ochre text-sm">
          <MapPinned size={16} /> Use my location
        </button>
      </div>

      {nearbyCoords && <p className="text-xs text-ink/50 mb-4">Showing artisans within 50km of your location.</p>}

      {loading ? (
        <p className="text-ink/50">Loading artisans...</p>
      ) : artisans.length === 0 ? (
        <p className="text-ink/50">No artisans found matching your filters.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {artisans.map(({ user, profile }) => <ArtisanCard key={user._id} user={user} profile={profile} />)}
        </div>
      )}
    </div>
  );
}
