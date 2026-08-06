import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import CourseCard from '../components/CourseCard';

const CATEGORIES = ['Pottery', 'Weaving & Textiles', 'Wood Carving', 'Jewellery Making', 'Painting', 'Embroidery', 'Metal Craft', 'Leather Craft', 'Bamboo & Cane', 'Other'];

export default function Courses() {
  const [params, setParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(params.get('category') || '');
  const [search, setSearch] = useState(params.get('search') || '');
  const [level, setLevel] = useState('');

  useEffect(() => {
    setLoading(true);
    const query = {};
    if (category) query.category = category;
    if (search) query.search = search;
    if (level) query.level = level;
    api
      .get('/courses', { params: query })
      .then((r) => setCourses(r.data.data))
      .finally(() => setLoading(false));
  }, [category, search, level]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <span className="eyebrow">Learn a traditional craft</span>
      <h1 className="font-display text-3xl mt-1 mb-8">Courses & Demo Sessions</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          className="input md:max-w-xs"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input md:max-w-[220px]" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input md:max-w-[180px]" value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">All Levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      {loading ? (
        <p className="text-ink/50">Loading courses...</p>
      ) : courses.length === 0 ? (
        <p className="text-ink/50">No courses match your filters yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {courses.map((c) => <CourseCard key={c._id} course={c} />)}
        </div>
      )}
    </div>
  );
}
