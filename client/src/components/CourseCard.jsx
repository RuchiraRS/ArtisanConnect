import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users } from 'lucide-react';
import RatingStars from './RatingStars';

export default function CourseCard({ course }) {
  const price = course.discountPrice > 0 ? course.discountPrice : course.price;
  return (
    <Link to={`/courses/${course._id}`} className="card overflow-hidden flex flex-col group">
      <div className="h-40 bg-ink/5 relative overflow-hidden">
        {course.thumbnail ? (
          <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink/30 font-display text-sm">
            {course.craftCategory}
          </div>
        )}
        <span className="absolute top-2 left-2 stamp bg-white/80">{course.level}</span>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <span className="eyebrow">{course.craftCategory}</span>
        <h3 className="font-display text-lg leading-snug">{course.title}</h3>
        <p className="text-sm text-ink/60">by {course.artisan?.name || 'Artisan'}</p>
        <RatingStars value={course.ratingAvg || 0} count={course.ratingCount || 0} />
        <div className="flex items-center gap-3 text-xs text-ink/50 mt-1">
          <span className="flex items-center gap-1"><Clock size={13} /> {course.durationWeeks} wks</span>
          <span className="flex items-center gap-1"><Users size={13} /> {course.enrolledCount || 0} enrolled</span>
        </div>
        <div className="mt-auto pt-2 flex items-center gap-2">
          <span className="font-display text-lg text-madder">₹{price}</span>
          {course.discountPrice > 0 && (
            <span className="text-xs text-ink/40 line-through">₹{course.price}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
