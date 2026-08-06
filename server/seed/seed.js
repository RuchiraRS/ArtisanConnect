const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const ArtisanProfile = require('../models/ArtisanProfile');
const Course = require('../models/Course');
const Product = require('../models/Product');
const Exhibition = require('../models/Exhibition');

const run = async () => {
  await connectDB();

  if (process.argv.includes('-d')) {
    await Promise.all([
      User.deleteMany(),
      ArtisanProfile.deleteMany(),
      Course.deleteMany(),
      Product.deleteMany(),
      Exhibition.deleteMany(),
    ]);
    console.log('All data destroyed.');
    return process.exit(0);
  }

  await Promise.all([
    User.deleteMany(),
    ArtisanProfile.deleteMany(),
    Course.deleteMany(),
    Product.deleteMany(),
    Exhibition.deleteMany(),
  ]);

  // --- Artisans ---
  const meera = await User.create({
    name: 'Meera Devi',
    email: 'meera@artisanconnect.test',
    password: 'password123',
    role: 'artisan',
    bio: 'Third-generation Jaipur blue-pottery artist.',
    avatar: 'https://res.cloudinary.com/demo/image/upload/w_200,h_200,c_fill,g_face/face_left.jpg',
    location: { coordinates: [75.7873, 26.9124], address: 'Jaipur, Rajasthan', city: 'Jaipur', state: 'Rajasthan' },
  });
  const arjun = await User.create({
    name: 'Arjun Kutty',
    email: 'arjun@artisanconnect.test',
    password: 'password123',
    role: 'artisan',
    bio: 'Master wood-carver from Kerala specialising in rosewood sculpture.',
    avatar: 'https://res.cloudinary.com/demo/image/upload/w_200,h_200,c_fill,g_face/face_right.jpg',
    location: { coordinates: [76.2711, 9.9312], address: 'Kochi, Kerala', city: 'Kochi', state: 'Kerala' },
  });

  await ArtisanProfile.create([
    {
      user: meera._id,
      craftSpecialty: 'Pottery',
      tagline: 'Keeping the blue-pottery tradition alive',
      experienceYears: 18,
      story: 'Learned the craft from my grandmother; now teaching the next generation online and in person.',
      verifiedArtisan: true,
    },
    {
      user: arjun._id,
      craftSpecialty: 'Wood Carving',
      tagline: 'Carving stories into rosewood',
      experienceYears: 12,
      verifiedArtisan: true,
    },
  ]);

  await User.create({
    name: 'Priya Sharma',
    email: 'priya@artisanconnect.test',
    password: 'password123',
    role: 'student',
    location: { coordinates: [77.209, 28.6139], city: 'Delhi', state: 'Delhi' },
  });

  await User.create({
    name: 'Admin',
    email: 'admin@artisanconnect.test',
    password: 'password123',
    role: 'admin',
  });

  // --- Courses ---
  await Course.create([
    {
      artisan: meera._id,
      title: 'Introduction to Jaipur Blue Pottery',
      description: 'Learn the fundamentals of blue pottery, from clay-quartz dough to hand-painting motifs.',
      craftCategory: 'Pottery',
      price: 2499,
      discountPrice: 1999,
      durationWeeks: 4,
      sessionsPerWeek: 2,
      level: 'Beginner',
      maxStudents: 25,
      status: 'published',
      thumbnail: 'https://res.cloudinary.com/demo/image/upload/w_600,h_400,c_fill/sample.jpg',
      demoVideoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4',
      syllabus: [
        { week: 1, topic: 'Materials & Tools', details: 'Understanding quartz dough and natural dyes' },
        { week: 2, topic: 'Shaping Basics', details: 'Hand-building small forms' },
        { week: 3, topic: 'Motif Painting', details: 'Traditional floral and geometric patterns' },
        { week: 4, topic: 'Glazing & Firing', details: 'Finishing techniques' },
      ],
      sessions: [
        { title: 'Free Demo: Meet Your Artisan', isDemo: true, durationMinutes: 20 },
        { title: 'Session 1: Materials & Tools', durationMinutes: 60 },
      ],
      tags: ['pottery', 'blue pottery', 'jaipur', 'ceramics'],
    },
    {
      artisan: arjun._id,
      title: 'Rosewood Relief Carving for Beginners',
      description: 'Master traditional Kerala relief carving techniques on rosewood panels.',
      craftCategory: 'Wood Carving',
      price: 3499,
      durationWeeks: 6,
      sessionsPerWeek: 1,
      level: 'Beginner',
      maxStudents: 15,
      status: 'published',
      thumbnail: 'https://res.cloudinary.com/demo/image/upload/w_600,h_400,c_fill/woman.jpg',
      demoVideoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4',
      syllabus: [{ week: 1, topic: 'Tool Safety & Sharpening', details: 'Chisels and mallets' }],
      sessions: [{ title: 'Free Demo: Carving Basics', isDemo: true, durationMinutes: 25 }],
      tags: ['wood carving', 'kerala', 'rosewood', 'sculpture'],
    },
  ]);

  // --- Products ---
  await Product.create([
    {
      artisan: meera._id,
      title: 'Hand-painted Blue Pottery Vase',
      description: 'Traditional Jaipur blue pottery vase, hand painted with floral motifs.',
      category: 'Pottery',
      price: 1499,
      stock: 12,
      materials: ['Quartz clay', 'Natural dye'],
      images: ['https://res.cloudinary.com/demo/image/upload/w_600,h_600,c_fill/sample.jpg'],
    },
    {
      artisan: arjun._id,
      title: 'Carved Rosewood Elephant Sculpture',
      description: 'Intricately hand-carved rosewood elephant, a signature Kerala craft piece.',
      category: 'Wood Craft',
      price: 3999,
      stock: 5,
      materials: ['Rosewood'],
      images: ['https://res.cloudinary.com/demo/image/upload/w_600,h_600,c_fill/kitten_fighting.jpg'],
    },
  ]);

  // --- Exhibitions ---
  await Exhibition.create([
    {
      title: 'Jaipur Handicrafts Carnival 2026',
      description: "A 3-day carnival celebrating Rajasthan's handicraft heritage with live demos, stalls and workshops.",
      category: 'Carnival',
      organizer: meera._id,
      coverImage: 'https://res.cloudinary.com/demo/image/upload/w_800,h_450,c_fill/couple.jpg',
      venueName: 'Jawahar Kala Kendra',
      address: 'JLN Marg, Jaipur, Rajasthan',
      location: { type: 'Point', coordinates: [75.8127, 26.8951] },
      startDate: new Date('2026-11-14'),
      endDate: new Date('2026-11-16'),
      ticketPrice: 99,
      totalSeats: 500,
      participatingArtisans: [{ artisan: arjun._id, status: 'approved', stallNumber: 'B-12' }],
    },
    {
      title: 'Kochi Craft & Carving Fair',
      description: 'A weekend fair showcasing Kerala\'s wood carving, coir craft and traditional mural artists.',
      category: 'Craft Fair',
      organizer: arjun._id,
      coverImage: 'https://res.cloudinary.com/demo/image/upload/w_800,h_450,c_fill/woman.jpg',
      venueName: 'Durbar Hall Ground',
      address: 'Durbar Hall Road, Kochi, Kerala',
      location: { type: 'Point', coordinates: [76.2822, 9.9754] },
      startDate: new Date('2026-12-05'),
      endDate: new Date('2026-12-07'),
      ticketPrice: 49,
      totalSeats: 300,
      participatingArtisans: [{ artisan: meera._id, status: 'requested' }],
    },
  ]);

  console.log('Seed data created successfully.');
  console.log('Sample logins (password123): meera@artisanconnect.test (artisan), priya@artisanconnect.test (student), admin@artisanconnect.test (admin)');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
