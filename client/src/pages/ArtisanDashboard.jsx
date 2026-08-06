import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Trash2, Pencil } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import RatingStars from '../components/RatingStars';
import FileUpload from '../components/FileUpload';

const CRAFT_CATEGORIES = ['Pottery', 'Weaving & Textiles', 'Wood Carving', 'Jewellery Making', 'Painting', 'Embroidery', 'Metal Craft', 'Leather Craft', 'Bamboo & Cane', 'Other'];
const PRODUCT_CATEGORIES = ['Pottery', 'Textiles', 'Jewellery', 'Home Decor', 'Wood Craft', 'Paintings', 'Leather Goods', 'Bamboo & Cane', 'Other'];
const TABS = ['Profile', 'Courses', 'Products', 'Exhibitions', 'Sales'];

const emptyCourse = { title: '', description: '', craftCategory: 'Pottery', price: '', discountPrice: '', durationWeeks: 4, sessionsPerWeek: 1, level: 'Beginner', maxStudents: 20, thumbnail: '', demoVideoUrl: '', status: 'published' };
const emptyProduct = { title: '', description: '', category: 'Pottery', price: '', discountPrice: '', stock: 1, materials: '', images: [] };
const emptyExhibition = { title: '', description: '', category: 'Exhibition', venueName: '', address: '', startDate: '', endDate: '', ticketPrice: 0, totalSeats: 100, lng: '', lat: '', coverImage: '' };

export default function ArtisanDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('Profile');

  const [profile, setProfile] = useState({ craftSpecialty: 'Pottery', tagline: '', experienceYears: 0, story: '', workshopAddress: '', portfolioImages: [] });
  const [courses, setCourses] = useState([]);
  const [products, setProducts] = useState([]);
  const [exhibitions, setExhibitions] = useState({ organized: [], participating: [] });
  const [sales, setSales] = useState([]);

  const [courseForm, setCourseForm] = useState(emptyCourse);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [exhibitionForm, setExhibitionForm] = useState(emptyExhibition);

  const loadAll = () => {
    api.get(`/artisans/${user._id}`).then((r) => r.data.data.profile && setProfile(r.data.data.profile));
    api.get('/courses/mine').then((r) => setCourses(r.data.data));
    api.get('/products/mine').then((r) => setProducts(r.data.data));
    api.get('/exhibitions/mine').then((r) => setExhibitions(r.data.data));
    api.get('/orders/artisan-sales').then((r) => setSales(r.data.data));
  };

  useEffect(() => { loadAll(); }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put('/artisans/me', profile);
      toast.success('Profile updated');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to update'); }
  };

  const createCourse = async (e) => {
    e.preventDefault();
    try {
      await api.post('/courses', { ...courseForm, price: Number(courseForm.price), discountPrice: Number(courseForm.discountPrice) || 0 });
      toast.success('Course created!');
      setCourseForm(emptyCourse);
      loadAll();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to create course'); }
  };

  const deleteCourse = async (id) => {
    if (!confirm('Delete this course?')) return;
    await api.delete(`/courses/${id}`);
    toast.success('Course deleted');
    loadAll();
  };

  const createProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', {
        ...productForm,
        price: Number(productForm.price),
        discountPrice: Number(productForm.discountPrice) || 0,
        stock: Number(productForm.stock),
        materials: productForm.materials.split(',').map((m) => m.trim()).filter(Boolean),
        images: productForm.images,
      });
      toast.success('Product listed!');
      setProductForm(emptyProduct);
      loadAll();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to list product'); }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    toast.success('Product deleted');
    loadAll();
  };

  const createExhibition = async (e) => {
    e.preventDefault();
    try {
      await api.post('/exhibitions', {
        ...exhibitionForm,
        ticketPrice: Number(exhibitionForm.ticketPrice),
        totalSeats: Number(exhibitionForm.totalSeats),
      });
      toast.success('Exhibition created!');
      setExhibitionForm(emptyExhibition);
      loadAll();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to create exhibition'); }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <span className="eyebrow">Artisan Studio</span>
      <h1 className="font-display text-3xl mt-1 mb-8">Welcome back, {user.name.split(' ')[0]}</h1>

      <div className="flex gap-2 mb-8 border-b border-ink/10 overflow-x-auto">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 ${tab === t ? 'border-madder text-madder' : 'border-transparent text-ink/50'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'Profile' && (
        <form onSubmit={saveProfile} className="card p-6 space-y-4 max-w-xl">
          <div>
            <label className="label">Craft specialty</label>
            <select className="input" value={profile.craftSpecialty} onChange={(e) => setProfile({ ...profile, craftSpecialty: e.target.value })}>
              {CRAFT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Tagline</label>
            <input className="input" value={profile.tagline} onChange={(e) => setProfile({ ...profile, tagline: e.target.value })} />
          </div>
          <div>
            <label className="label">Years of experience</label>
            <input type="number" className="input" value={profile.experienceYears} onChange={(e) => setProfile({ ...profile, experienceYears: e.target.value })} />
          </div>
          <div>
            <label className="label">Your craft journey (story)</label>
            <textarea rows={4} className="input" value={profile.story} onChange={(e) => setProfile({ ...profile, story: e.target.value })} />
          </div>
          <div>
            <label className="label">Workshop address</label>
            <input className="input" value={profile.workshopAddress} onChange={(e) => setProfile({ ...profile, workshopAddress: e.target.value })} />
          </div>
          <div>
            <label className="label">Portfolio images</label>
            <FileUpload
              folder="artisans"
              multiple
              accept="image/*"
              existingUrls={profile.portfolioImages}
              onUploaded={(urls) => setProfile({ ...profile, portfolioImages: urls })}
            />
          </div>
          <button className="btn-primary">Save Profile</button>
        </form>
      )}

      {tab === 'Courses' && (
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={createCourse} className="card p-6 space-y-3 h-fit">
            <h3 className="font-display text-lg mb-1">Create a Course</h3>
            <input required placeholder="Course title" className="input" value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} />
            <textarea required placeholder="Description" rows={3} className="input" value={courseForm.description} onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })} />
            <select className="input" value={courseForm.craftCategory} onChange={(e) => setCourseForm({ ...courseForm, craftCategory: e.target.value })}>
              {CRAFT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-3">
              <input required type="number" placeholder="Price (₹)" className="input" value={courseForm.price} onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })} />
              <input type="number" placeholder="Discount price (₹)" className="input" value={courseForm.discountPrice} onChange={(e) => setCourseForm({ ...courseForm, discountPrice: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input required type="number" placeholder="Duration (weeks)" className="input" value={courseForm.durationWeeks} onChange={(e) => setCourseForm({ ...courseForm, durationWeeks: e.target.value })} />
              <input type="number" placeholder="Max students" className="input" value={courseForm.maxStudents} onChange={(e) => setCourseForm({ ...courseForm, maxStudents: e.target.value })} />
            </div>
            <select className="input" value={courseForm.level} onChange={(e) => setCourseForm({ ...courseForm, level: e.target.value })}>
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
            <div>
              <label className="label">Course thumbnail</label>
              <FileUpload
                folder="courses"
                accept="image/*"
                existingUrls={courseForm.thumbnail ? [courseForm.thumbnail] : []}
                onUploaded={(url) => setCourseForm({ ...courseForm, thumbnail: url })}
              />
            </div>
            <div>
              <label className="label">Free demo session (video)</label>
              <FileUpload
                folder="courses/demos"
                accept="video/*"
                existingUrls={courseForm.demoVideoUrl ? [courseForm.demoVideoUrl] : []}
                onUploaded={(url) => setCourseForm({ ...courseForm, demoVideoUrl: url })}
              />
            </div>
            <button className="btn-primary w-full"><Plus size={16} /> Publish Course</button>
          </form>

          <div className="space-y-3">
            {courses.map((c) => (
              <div key={c._id} className="card p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{c.title}</p>
                  <button onClick={() => deleteCourse(c._id)}><Trash2 size={16} className="text-ink/40 hover:text-madder" /></button>
                </div>
                <p className="text-xs text-ink/50 mt-1">₹{c.price} · {c.durationWeeks} wks · {c.enrolledCount}/{c.maxStudents} enrolled · {c.status}</p>
                <RatingStars value={c.ratingAvg} count={c.ratingCount} size={12} />
                <div className="mt-3">
                  <label className="label">Add student work</label>
                  <FileUpload
                    folder="student-work"
                    accept="image/*"
                    onUploaded={async (url) => {
                      try {
                        await api.post(`/courses/${c._id}/student-work`, {
                          studentName: 'Student',
                          imageUrl: url,
                          caption: '',
                        });
                        toast.success('Added to student showcase');
                        loadAll();
                      } catch (err) {
                        toast.error(err.response?.data?.message || 'Failed to add');
                      }
                    }}
                  />
                </div>
              </div>
            ))}
            {courses.length === 0 && <p className="text-sm text-ink/50">No courses yet — create your first one!</p>}
          </div>
        </div>
      )}

      {tab === 'Products' && (
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={createProduct} className="card p-6 space-y-3 h-fit">
            <h3 className="font-display text-lg mb-1">List a Product</h3>
            <input required placeholder="Product title" className="input" value={productForm.title} onChange={(e) => setProductForm({ ...productForm, title: e.target.value })} />
            <textarea required placeholder="Description" rows={3} className="input" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} />
            <select className="input" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}>
              {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="grid grid-cols-3 gap-3">
              <input required type="number" placeholder="Price (₹)" className="input" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} />
              <input type="number" placeholder="Discount ₹" className="input" value={productForm.discountPrice} onChange={(e) => setProductForm({ ...productForm, discountPrice: e.target.value })} />
              <input required type="number" placeholder="Stock" className="input" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })} />
            </div>
            <input placeholder="Materials (comma separated)" className="input" value={productForm.materials} onChange={(e) => setProductForm({ ...productForm, materials: e.target.value })} />
            <div>
              <label className="label">Product photos</label>
              <FileUpload
                folder="products"
                multiple
                accept="image/*"
                existingUrls={productForm.images}
                onUploaded={(urls) => setProductForm({ ...productForm, images: urls })}
              />
            </div>
            <button className="btn-primary w-full"><Plus size={16} /> List Product</button>
          </form>

          <div className="space-y-3">
            {products.map((p) => (
              <div key={p._id} className="card p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{p.title}</p>
                  <button onClick={() => deleteProduct(p._id)}><Trash2 size={16} className="text-ink/40 hover:text-madder" /></button>
                </div>
                <p className="text-xs text-ink/50 mt-1">₹{p.price} · {p.stock} in stock · {p.unitsSold} sold</p>
                <RatingStars value={p.ratingAvg} count={p.ratingCount} size={12} />
              </div>
            ))}
            {products.length === 0 && <p className="text-sm text-ink/50">No products listed yet.</p>}
          </div>
        </div>
      )}

      {tab === 'Exhibitions' && (
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={createExhibition} className="card p-6 space-y-3 h-fit">
            <h3 className="font-display text-lg mb-1">Organize an Exhibition / Carnival</h3>
            <input required placeholder="Title" className="input" value={exhibitionForm.title} onChange={(e) => setExhibitionForm({ ...exhibitionForm, title: e.target.value })} />
            <textarea required placeholder="Description" rows={3} className="input" value={exhibitionForm.description} onChange={(e) => setExhibitionForm({ ...exhibitionForm, description: e.target.value })} />
            <select className="input" value={exhibitionForm.category} onChange={(e) => setExhibitionForm({ ...exhibitionForm, category: e.target.value })}>
              <option>Exhibition</option><option>Carnival</option><option>Craft Fair</option><option>Workshop Meetup</option>
            </select>
            <input required placeholder="Venue name" className="input" value={exhibitionForm.venueName} onChange={(e) => setExhibitionForm({ ...exhibitionForm, venueName: e.target.value })} />
            <input required placeholder="Address" className="input" value={exhibitionForm.address} onChange={(e) => setExhibitionForm({ ...exhibitionForm, address: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <input required type="date" className="input" value={exhibitionForm.startDate} onChange={(e) => setExhibitionForm({ ...exhibitionForm, startDate: e.target.value })} />
              <input required type="date" className="input" value={exhibitionForm.endDate} onChange={(e) => setExhibitionForm({ ...exhibitionForm, endDate: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" placeholder="Ticket price (₹)" className="input" value={exhibitionForm.ticketPrice} onChange={(e) => setExhibitionForm({ ...exhibitionForm, ticketPrice: e.target.value })} />
              <input type="number" placeholder="Total seats" className="input" value={exhibitionForm.totalSeats} onChange={(e) => setExhibitionForm({ ...exhibitionForm, totalSeats: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" step="any" placeholder="Longitude" className="input" value={exhibitionForm.lng} onChange={(e) => setExhibitionForm({ ...exhibitionForm, lng: e.target.value })} />
              <input type="number" step="any" placeholder="Latitude" className="input" value={exhibitionForm.lat} onChange={(e) => setExhibitionForm({ ...exhibitionForm, lat: e.target.value })} />
            </div>
            <div>
              <label className="label">Cover image</label>
              <FileUpload
                folder="exhibitions"
                accept="image/*"
                existingUrls={exhibitionForm.coverImage ? [exhibitionForm.coverImage] : []}
                onUploaded={(url) => setExhibitionForm({ ...exhibitionForm, coverImage: url })}
              />
            </div>
            <button className="btn-primary w-full"><Plus size={16} /> Create Exhibition</button>
          </form>

          <div className="space-y-4">
            <div>
              <h4 className="font-display text-base mb-2">Organized by you</h4>
              <div className="space-y-2">
                {exhibitions.organized.map((e) => (
                  <div key={e._id} className="card p-3 text-sm">
                    <p className="font-medium">{e.title}</p>
                    <p className="text-xs text-ink/50">{e.bookedSeats}/{e.totalSeats} seats booked · {e.participatingArtisans.length} artisan requests</p>
                  </div>
                ))}
                {exhibitions.organized.length === 0 && <p className="text-sm text-ink/50">None yet.</p>}
              </div>
            </div>
            <div>
              <h4 className="font-display text-base mb-2">Your participation requests</h4>
              <div className="space-y-2">
                {exhibitions.participating.map((e) => (
                  <div key={e._id} className="card p-3 text-sm flex justify-between">
                    <span>{e.title}</span>
                    <span className="text-xs text-ink/50">
                      {e.participatingArtisans.find((p) => p.artisan?._id === user._id || p.artisan === user._id)?.status}
                    </span>
                  </div>
                ))}
                {exhibitions.participating.length === 0 && <p className="text-sm text-ink/50">Browse exhibitions to request a stall.</p>}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'Sales' && (
        <div className="space-y-3">
          {sales.map((s) => (
            <div key={s.orderId} className="card p-4">
              <p className="text-xs text-ink/50 mb-2">Order #{s.orderId.slice(-6)} · {new Date(s.createdAt).toLocaleDateString()} · {s.orderStatus}</p>
              {s.items.map((it, i) => (
                <p key={i} className="text-sm">{it.title} × {it.quantity} — ₹{it.price * it.quantity}</p>
              ))}
            </div>
          ))}
          {sales.length === 0 && <p className="text-sm text-ink/50">No sales yet.</p>}
        </div>
      )}
    </div>
  );
}
