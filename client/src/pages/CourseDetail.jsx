import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Clock, Users, PlayCircle, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import RatingStars from '../components/RatingStars';
import StarInput from '../components/StarInput';

export default function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [enrolling, setEnrolling] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  const load = () => {
    api.get(`/courses/${id}`).then((r) => {
      setCourse(r.data.data.course);
      setReviews(r.data.data.reviews);
    });
  };

  useEffect(() => { load(); }, [id]);

  const enroll = async () => {
    if (!user) return navigate('/login', { state: { from: `/courses/${id}` } });
    setEnrolling(true);
    try {
      await api.post(`/enrollments/${id}`);
      toast.success('Enrolled! Find it in your student dashboard.');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Enrollment failed');
    } finally {
      setEnrolling(false);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reviews', { targetType: 'Course', targetId: id, ...reviewForm });
      toast.success('Thanks for your feedback!');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review (are you enrolled?)');
    }
  };

  if (!course) return <div className="max-w-5xl mx-auto px-4 py-16 text-ink/50">Loading course...</div>;

  const price = course.discountPrice > 0 ? course.discountPrice : course.price;
  const demoSession = course.sessions?.find((s) => s.isDemo);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-3 gap-10">
      <div className="md:col-span-2 space-y-8">
        <div>
          <span className="eyebrow">{course.craftCategory} · {course.level}</span>
          <h1 className="font-display text-3xl mt-1 mb-3">{course.title}</h1>
          <div className="flex items-center gap-4 text-sm text-ink/60">
            <Link to={`/artisans/${course.artisan._id}`} className="font-medium text-madder">
              by {course.artisan.name}
            </Link>
            <RatingStars value={course.ratingAvg} count={course.ratingCount} />
          </div>
        </div>

        {(course.demoVideoUrl || demoSession) && (
          <div className="card p-5 bg-sage/5 border-sage/20">
            <h3 className="font-display text-lg flex items-center gap-2 mb-2">
              <PlayCircle size={20} className="text-sage" /> Free Demo Session
            </h3>
            <p className="text-sm text-ink/70">
              {demoSession?.title || 'Preview a live/recorded session with the artisan before enrolling.'}
            </p>
            {course.demoVideoUrl && (
              <a href={course.demoVideoUrl} target="_blank" rel="noreferrer" className="btn-outline mt-3 text-sm">
                Watch Demo
              </a>
            )}
          </div>
        )}

        <div>
          <h3 className="font-display text-lg mb-2">About this course</h3>
          <p className="text-ink/70 text-sm leading-relaxed">{course.description}</p>
        </div>

        {course.syllabus?.length > 0 && (
          <div>
            <h3 className="font-display text-lg mb-3">Syllabus</h3>
            <ol className="space-y-3">
              {course.syllabus.map((s, i) => (
                <li key={i} className="card p-4 flex gap-3">
                  <span className="stamp shrink-0 h-fit">W{s.week}</span>
                  <div>
                    <p className="font-medium text-sm">{s.topic}</p>
                    <p className="text-xs text-ink/60">{s.details}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {course.studentWork?.length > 0 && (
          <div>
            <h3 className="font-display text-lg mb-3">Student Work Showcase</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {course.studentWork.map((w) => (
                <div key={w._id} className="card overflow-hidden">
                  <img src={w.imageUrl} alt={w.caption} className="w-full h-28 object-cover" />
                  <div className="p-2">
                    <p className="text-xs font-medium">{w.studentName}</p>
                    <p className="text-[11px] text-ink/50">{w.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="font-display text-lg mb-3">Feedback & Ratings</h3>
          {user && user.role === 'student' && (
            <form onSubmit={submitReview} className="card p-4 mb-4 space-y-3">
              <StarInput value={reviewForm.rating} onChange={(v) => setReviewForm({ ...reviewForm, rating: v })} />
              <textarea
                className="input"
                rows={2}
                placeholder="Share your experience with this course..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              />
              <button className="btn-secondary text-sm">Submit Review</button>
            </form>
          )}
          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r._id} className="card p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{r.user?.name}</span>
                  <RatingStars value={r.rating} size={12} />
                </div>
                <p className="text-sm text-ink/70">{r.comment}</p>
              </div>
            ))}
            {reviews.length === 0 && <p className="text-sm text-ink/50">No reviews yet — be the first enrolled student to share feedback.</p>}
          </div>
        </div>
      </div>

      <div>
        <div className="card p-5 sticky top-24 space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl text-madder">₹{price}</span>
            {course.discountPrice > 0 && <span className="text-sm text-ink/40 line-through">₹{course.price}</span>}
          </div>
          <div className="text-sm text-ink/60 space-y-1.5">
            <p className="flex items-center gap-2"><Clock size={14} /> {course.durationWeeks} weeks · {course.sessionsPerWeek}x/week</p>
            <p className="flex items-center gap-2"><Users size={14} /> {course.enrolledCount}/{course.maxStudents} enrolled</p>
            <p className="flex items-center gap-2"><CheckCircle2 size={14} /> Language: {course.language}</p>
          </div>
          <button onClick={enroll} disabled={enrolling} className="btn-primary w-full">
            {enrolling ? 'Enrolling...' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
