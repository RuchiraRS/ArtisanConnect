# ArtisanConnect 2.0 — Artisan Support Platform (MERN)

An enhanced, fully backend-integrated rebuild of ArtisanConnect: artisans teach courses, sell handmade
products, and run exhibitions/carnivals; students enroll and learn; customers buy products and book
exhibition tickets; and everyone can discover nearby artisans and craftsmen.

## Tech Stack
- **Frontend:** React 18 + Vite + Tailwind CSS + React Router + Axios
- **Backend:** Node.js + Express.js + Mongoose (MongoDB) + JWT auth + Multer uploads
- **Database:** MongoDB (local or Atlas), with `2dsphere` geo-indexes for "nearby" search

---

## 1. Project Structure

```
artisanconnect/
├── server/                # Express + MongoDB API
│   ├── config/db.js
│   ├── models/            # User, ArtisanProfile, Course, Enrollment, Review,
│   │                       Product, Order, Exhibition, Ticket, Message
│   ├── controllers/       # business logic per resource
│   ├── routes/            # REST endpoints
│   ├── middleware/         # auth (JWT + roles), upload (multer), error handler
│   ├── seed/seed.js        # sample data loader
│   └── server.js
└── client/                # React app
    ├── src/pages/          # route-level screens
    ├── src/components/     # Navbar, cards, rating widgets, etc.
    ├── src/context/        # AuthContext, CartContext
    └── src/api/axios.js
```

## 2. Setup

### Backend
```bash
cd server
# .env is already filled in with your MongoDB Atlas + Cloudinary credentials.
# Just double-check server/.env has the right values, then:
npm install
npm run seed                # loads 2 sample artisans, courses, products, 2 exhibitions
npm run dev                  # starts on http://localhost:5000
```

**Database:** connects to MongoDB Atlas (cloud) via `MONGO_URI` in `server/.env` — no local MongoDB
install needed. If you ever want to point it at a fresh Atlas cluster instead, just swap that one value.

**Media storage:** all image/video uploads (course thumbnails, demo videos, product photos, artisan
portfolios, exhibition cover images, student-work showcase pieces) stream directly to **Cloudinary** —
nothing is saved to local disk. Set these three values in `server/.env` from your Cloudinary
Dashboard → Settings → API Keys:
```
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```
Upload endpoints: `POST /api/uploads?folder=courses|products|artisans|exhibitions|student-work` (single
file, field name `file`) and `POST /api/uploads/multiple?folder=...` (field name `files`, up to 10). Each
returns a Cloudinary `secure_url` your frontend then saves onto the course/product/exhibition record.

> **Security note:** `server/.env` holds real database and Cloudinary credentials — never commit it
> (it's already in `.gitignore`) and rotate any credentials that were ever pasted into a chat, email, or
> shared document.

### Frontend
```bash
cd client
cp .env.example .env         # points to http://localhost:5000/api by default
npm install
npm run dev                  # starts on http://localhost:5173
```

### Seeded demo logins (password: `password123`)
| Role    | Email                        |
|---------|------------------------------|
| Artisan | meera@artisanconnect.test    |
| Artisan | arjun@artisanconnect.test    |
| Student | priya@artisanconnect.test    |
| Admin   | admin@artisanconnect.test    |

---

## 3. Feature Checklist (what's implemented)

**Artisans**
- Register/login, build a profile (craft specialty, story, portfolio, workshop address, social links)
- Create courses with duration, price/discount price, syllabus, **free demo session**, level, language
- Add **student work showcase** images to a course
- View enrolled students per course
- List handmade **products** for sale (materials, stock, images, customizable flag)
- View orders/sales for their products
- Organize **exhibitions/carnivals** (venue, geo-location, dates, ticket price, seat count)
- Request to participate (get a stall) in another organizer's exhibition; organizer approves/rejects

**Students**
- Browse/search/filter courses by craft category, level, price
- Watch a free demo session before enrolling
- Enroll in a course (mock payment settles instantly), track **progress %**
- Leave **ratings & reviews** (only after enrolling, to keep feedback authentic)

**Customers**
- Browse/search the marketplace, add to cart, checkout with shipping address (client-side cart + real order API)
- **Explore nearby artisans** using browser geolocation + MongoDB `$nearSphere`
- **Browse & book exhibition tickets**, see seats remaining, get a ticket code
- Review products

**Platform-wide**
- JWT auth with role-based route protection (student / artisan / admin)
- Global search across courses, products, artisans, exhibitions
- Image/video uploads (multer) for thumbnails, portfolios, product photos
- Direct messaging model (student ↔ artisan) — API ready, wire up a chat UI when needed

---

## 4. API Quick Reference

All responses are `{ success, data, ... }`. Protected routes need `Authorization: Bearer <token>`.

| Resource | Endpoint | Notes |
|---|---|---|
| Auth | `POST /api/auth/register`, `/login`, `GET/PUT /me` | role: student / artisan |
| Artisans | `GET /api/artisans?craft=&city=&lng=&lat=&radiusKm=` | nearby search |
| | `PUT /api/artisans/me` · `GET /api/artisans/:userId` | profile + public page |
| Courses | `GET/POST /api/courses` · `GET/PUT/DELETE /api/courses/:id` | |
| | `GET /api/courses/mine` · `POST /api/courses/:id/student-work` | |
| | `GET /api/courses/:id/students` | |
| Enrollments | `POST /api/enrollments/:courseId` · `GET /api/enrollments/mine` | |
| | `PUT /api/enrollments/:id/progress` | |
| Reviews | `POST /api/reviews` · `GET /api/reviews/:targetType/:targetId` | targetType: Course/Product/Artisan |
| Products | `GET/POST /api/products` · `GET/PUT/DELETE /api/products/:id` · `GET /api/products/mine` | |
| Orders | `POST /api/orders` · `GET /api/orders/mine` · `GET /api/orders/artisan-sales` | |
| Exhibitions | `GET/POST /api/exhibitions` · `GET/PUT /api/exhibitions/:id` | |
| | `POST /api/exhibitions/:id/participate` · `PUT /api/exhibitions/:id/participate/:artisanId` | |
| Tickets | `POST /api/tickets/:exhibitionId` · `GET /api/tickets/mine` · `PUT /api/tickets/:id/check-in` | |
| Uploads | `POST /api/uploads` (field `file`) · `POST /api/uploads/multiple` (field `files`) | |
| Search | `GET /api/search?q=` | |
| Messages | `POST /api/messages` · `GET /api/messages/inbox` · `GET /api/messages/thread/:userId` | |

---

## 5. Unique Feature Ideas to Grow Local Artisan Reach

Beyond what's built, here are ideas worth adding for a stronger differentiator (and great "future work"
talking points if this is for a resume/hackathon):

1. **Craft Heritage Map** — an interactive map (Mapbox/Leaflet) plotting every verified artisan and craft
   cluster by region, so a visitor can literally see "where Madhubani painting comes from" and browse by
   geography, not just category.
2. **Skill-Barter Exchange** — let artisans trade skills with each other (e.g. a potter teaches a weaver
   glazing in exchange for loom lessons), building a community layer beyond pure commerce.
3. **Live Micro-Workshops (30–45 min)** — cheap, ticketed live-stream sessions (via a WebRTC/Jitsi embed)
   as a low-commitment entry point before someone buys a full multi-week course.
4. **"Sponsor a Learner" Micro-Scholarships** — customers can gift a course seat to an underprivileged
   learner nominated by the artisan; builds social good + press-worthy story.
5. **Provenance Certificates / Digital Craft Passport** — every product ships with a QR code linking to
   a short video of the artisan making it, materials sourced, and their story — combats "fake handmade"
   competition from mass manufacturers.
6. **Cooperative Storefronts** — a village/cluster of artisans can open a shared shop page (e.g. "Jaipur
   Blue Pottery Collective") to pool visibility and split exhibition stall costs.
7. **Seasonal Craft Calendar & Festival Alerts** — push notifications/email digests for exhibitions and
   carnivals near the user's saved location, tied to festival seasons (Diwali, local melas, etc.).
8. **AI-assisted Listing Helper** — auto-generate a polished product/course description from a few bullet
   points or a photo, lowering the barrier for less tech-savvy artisans (Anthropic/OpenAI API friendly).
9. **Buy-One-Gift-One-Lesson** — every purchase of a physical product includes a discount code for a demo
   session with that same artisan, cross-pollinating the shop and the classroom.
10. **Artisan Impact Dashboard** — show each artisan simple analytics (views, wishlist adds, revenue trend,
    top regions buying from them) so first-time sellers understand what's working.
11. **Trust & Verification Badges** — government artisan ID / GI-tag (Geographical Indication) verification
    badge, distinct from a generic "verified" checkmark, which matters a lot for authenticity in Indian
    handicraft markets.
12. **Low-bandwidth / Voice-first Mode** — many craftsmen have limited literacy or connectivity; a
    voice-guided listing flow (record a description instead of typing) removes a real adoption barrier.

---

## 6. Notes for your resume/report

You can describe this build as: *"Rebuilt ArtisanConnect with a modular MERN backend (10+ Mongoose models,
role-based JWT auth, geospatial search) and a redesigned React frontend, adding course enrollment with
progress tracking, a handmade-goods marketplace with checkout, and exhibition ticketing with artisan
stall requests — extending the original code-a-thon prototype into a production-shaped multi-sided
platform."*
