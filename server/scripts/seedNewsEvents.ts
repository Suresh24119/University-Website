import mongoose from 'mongoose';
import dotenv from 'dotenv';
import News from '../models/News';
import Event from '../models/Event';
import ManagementProfile from '../models/ManagementProfile';
import User from '../models/User';

dotenv.config();

async function seedNewsEventsManagement() {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/excellence_university';
    
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB\n');

    // Find or create a sample admin user for author/organizer references
    let adminUser = await User.findOne({ role: 'admin' });
    if (!adminUser) {
      console.log('⚠️  No admin user found. Creating sample admin...');
      adminUser = await User.create({
        username: 'admin',
        email: 'admin@excellence.edu',
        password: 'admin123',
        role: 'admin',
        firstName: 'System',
        lastName: 'Administrator',
        department: 'Administration'
      });
      console.log('✅ Sample admin user created\n');
    }

    // Seed News
    console.log('📰 Seeding News...');
    const newsCount = await News.countDocuments();
    if (newsCount === 0) {
      await News.insertMany([
        {
          title: 'Library Reopens After Major Renovation',
          slug: 'library-reopens-after-renovation',
          summary: 'Our state-of-the-art library is now open with expanded digital resources and study spaces.',
          content: `<p>We are thrilled to announce that the Excellence University Library has officially reopened after a comprehensive six-month renovation project.</p>
          
<p>The renovated library features:</p>
<ul>
  <li>50% more study spaces with modern ergonomic furniture</li>
  <li>Advanced digital resource center with 100+ workstations</li>
  <li>Collaborative learning pods for group projects</li>
  <li>Expanded collection with 10,000+ new titles</li>
  <li>24/7 access for students and faculty</li>
</ul>

<p>Visit us today and experience the future of academic research!</p>`,
          status: 'published',
          published_at: new Date(),
          author_id: adminUser._id,
          cover_image_url: '/images/library-renovation.jpg',
          tags: ['library', 'facilities', 'renovation']
        },
        {
          title: 'Research Grant Awarded for AI Innovation',
          slug: 'research-grant-ai-innovation',
          summary: 'Computer Science department receives $2M grant for artificial intelligence research.',
          content: `<p>Excellence University's Computer Science department has been awarded a prestigious $2 million research grant from the National Science Foundation to advance artificial intelligence research.</p>

<p>The three-year project will focus on:</p>
<ul>
  <li>Machine learning algorithms for healthcare diagnostics</li>
  <li>Natural language processing for educational applications</li>
  <li>Ethical AI frameworks and governance</li>
</ul>

<p>Dr. Sarah Chen, lead researcher, stated: "This grant will enable us to push the boundaries of AI research while maintaining a strong focus on ethical considerations and real-world applications."</p>`,
          status: 'published',
          published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          author_id: adminUser._id,
          cover_image_url: '/images/ai-research.jpg',
          tags: ['research', 'ai', 'computer-science', 'grant']
        },
        {
          title: 'New Scholarship Program Announced',
          slug: 'new-scholarship-program-2024',
          summary: 'Merit-based scholarships now available for incoming students.',
          content: `<p>Excellence University is proud to announce a new merit-based scholarship program for the 2024-2025 academic year.</p>

<p>Program highlights:</p>
<ul>
  <li>Up to full tuition coverage for qualified students</li>
  <li>Open to all undergraduate programs</li>
  <li>Based on academic excellence and community involvement</li>
  <li>Renewable for up to four years</li>
</ul>

<p>Applications are now open. Visit our admissions office or apply online before March 31, 2024.</p>`,
          status: 'scheduled',
          scheduled_for: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
          author_id: adminUser._id,
          tags: ['scholarships', 'admissions', 'financial-aid']
        },
        {
          title: 'Campus Sustainability Initiative Launch',
          slug: 'campus-sustainability-initiative',
          summary: 'University commits to carbon neutrality by 2030.',
          content: `<p>Excellence University has launched an ambitious sustainability initiative with the goal of achieving carbon neutrality by 2030.</p>

<p>Key initiatives include:</p>
<ul>
  <li>Solar panel installation on all campus buildings</li>
  <li>Zero-waste dining halls</li>
  <li>Electric vehicle charging stations</li>
  <li>Green building certifications for new construction</li>
  <li>Student-led sustainability projects</li>
</ul>

<p>Join us in making our campus a model for environmental responsibility!</p>`,
          status: 'draft',
          author_id: adminUser._id,
          tags: ['sustainability', 'environment', 'campus']
        }
      ]);
      console.log('✅ Seeded 4 news articles\n');
    } else {
      console.log(`ℹ️  ${newsCount} news articles already exist, skipping...\n`);
    }

    // Seed Events
    console.log('📅 Seeding Events...');
    const eventCount = await Event.countDocuments();
    if (eventCount === 0) {
      await Event.insertMany([
        {
          title: 'Annual Science Fair 2024',
          slug: 'annual-science-fair-2024',
          description: 'Join us for our annual science fair featuring student research projects, demonstrations, and guest speakers from leading tech companies.',
          location: 'Main Campus Auditorium',
          is_online: false,
          start_time: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
          end_time: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000), // +8 hours
          capacity: 500,
          rsvp_enabled: true,
          status: 'published',
          organizer_id: adminUser._id,
          assets: [
            { type: 'image', url: '/images/science-fair-poster.jpg', name: 'Event Poster' }
          ]
        },
        {
          title: 'Virtual Career Fair - Tech Industry',
          slug: 'virtual-career-fair-tech-2024',
          description: 'Connect with top tech companies hiring for internships and full-time positions. Featuring Google, Microsoft, Amazon, and 50+ other companies.',
          location: 'Online via Zoom',
          is_online: true,
          start_time: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
          end_time: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000), // +6 hours
          rsvp_enabled: true,
          status: 'published',
          organizer_id: adminUser._id
        },
        {
          title: 'Guest Lecture: Future of Quantum Computing',
          slug: 'quantum-computing-lecture',
          description: 'Dr. Michael Zhang from MIT will discuss the latest breakthroughs in quantum computing and their implications for the future.',
          location: 'Engineering Building, Room 301',
          is_online: false,
          start_time: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
          end_time: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // +2 hours
          capacity: 150,
          rsvp_enabled: true,
          status: 'published',
          organizer_id: adminUser._id
        },
        {
          title: 'Student Orientation Week',
          slug: 'student-orientation-week-fall-2024',
          description: 'Welcome week for all new students. Campus tours, meet faculty, register for clubs, and make new friends!',
          location: 'Various Campus Locations',
          is_online: false,
          start_time: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
          end_time: new Date(Date.now() + 65 * 24 * 60 * 60 * 1000), // +5 days
          rsvp_enabled: true,
          status: 'draft',
          organizer_id: adminUser._id
        },
        {
          title: 'Alumni Networking Mixer',
          slug: 'alumni-networking-mixer-spring',
          description: 'Connect with fellow alumni, share experiences, and expand your professional network.',
          location: 'University Club',
          is_online: false,
          start_time: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
          end_time: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), // +4 hours
          capacity: 200,
          rsvp_enabled: true,
          status: 'published',
          organizer_id: adminUser._id
        }
      ]);
      console.log('✅ Seeded 5 events\n');
    } else {
      console.log(`ℹ️  ${eventCount} events already exist, skipping...\n`);
    }

    // Seed Management Profiles
    console.log('👥 Seeding Management Profiles...');
    const profileCount = await ManagementProfile.countDocuments();
    if (profileCount === 0) {
      await ManagementProfile.insertMany([
        {
          full_name: 'Dr. Anita Rao',
          title: 'Head Librarian',
          department: 'Library Services',
          bio: 'Dr. Rao has over 20 years of experience in academic library management and digital resource curation. She holds a Ph.D. in Library Science from Stanford University.',
          email: 'anita.rao@excellence.edu',
          phone: '+1 (555) 123-4567',
          profile_image_url: '/images/profiles/anita-rao.jpg',
          social: {
            linkedin: 'https://linkedin.com/in/anitarao',
            twitter: 'https://twitter.com/dranitarao'
          },
          sort_order: 1,
          visible: true
        },
        {
          full_name: 'Prof. James Mitchell',
          title: 'Dean of Computer Science',
          department: 'Computer Science',
          bio: 'Professor Mitchell is a renowned expert in artificial intelligence and machine learning. He has published over 100 research papers and led numerous groundbreaking projects.',
          email: 'james.mitchell@excellence.edu',
          phone: '+1 (555) 123-4568',
          profile_image_url: '/images/profiles/james-mitchell.jpg',
          social: {
            linkedin: 'https://linkedin.com/in/jamesmitchell',
            website: 'https://jamesmitchell.com'
          },
          sort_order: 2,
          visible: true
        },
        {
          full_name: 'Dr. Sarah Chen',
          title: 'Director of Research',
          department: 'Research & Innovation',
          bio: 'Dr. Chen oversees all research initiatives at Excellence University. Her work focuses on fostering interdisciplinary collaboration and securing research funding.',
          email: 'sarah.chen@excellence.edu',
          phone: '+1 (555) 123-4569',
          profile_image_url: '/images/profiles/sarah-chen.jpg',
          social: {
            linkedin: 'https://linkedin.com/in/sarahchen'
          },
          sort_order: 3,
          visible: true
        },
        {
          full_name: 'Michael Rodriguez',
          title: 'Student Affairs Coordinator',
          department: 'Student Services',
          bio: 'Michael is dedicated to enhancing student life on campus. He coordinates events, manages student organizations, and provides support services.',
          email: 'michael.rodriguez@excellence.edu',
          phone: '+1 (555) 123-4570',
          profile_image_url: '/images/profiles/michael-rodriguez.jpg',
          sort_order: 4,
          visible: true
        },
        {
          full_name: 'Dr. Emily Watson',
          title: 'Vice President of Academic Affairs',
          department: 'Administration',
          bio: 'Dr. Watson brings 15 years of higher education leadership experience. She is committed to academic excellence and innovative teaching methodologies.',
          email: 'emily.watson@excellence.edu',
          phone: '+1 (555) 123-4571',
          profile_image_url: '/images/profiles/emily-watson.jpg',
          social: {
            linkedin: 'https://linkedin.com/in/emilywatson',
            twitter: 'https://twitter.com/dremilywatson'
          },
          sort_order: 0, // Highest priority
          visible: true
        }
      ]);
      console.log('✅ Seeded 5 management profiles\n');
    } else {
      console.log(`ℹ️  ${profileCount} management profiles already exist, skipping...\n`);
    }

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ Seed completed successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);

  } catch (error: any) {
    console.error('\n❌ Seed failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

// Run the seed function
seedNewsEventsManagement();
