import mongoose from 'mongoose';
import Department from './models/Department';
import Faculty from './models/Faculty';
import News from './models/News';
import Event from './models/Event';

const seedDatabase = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/excellence_university';
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      family: 4, // Use IPv4
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Department.deleteMany({});
    await Faculty.deleteMany({});
    await News.deleteMany({});
    await Event.deleteMany({});

    // Seed Departments
    const departments = [
      { 
        name: "Computer Science", 
        description: "Cutting-edge technology and software development", 
        coursesCount: 25, 
        icon: "Computer" 
      },
      { 
        name: "Engineering", 
        description: "Mechanical, Civil, and Electrical engineering", 
        coursesCount: 30, 
        icon: "FlaskConical" 
      },
      { 
        name: "Mathematics", 
        description: "Pure and applied mathematics", 
        coursesCount: 15, 
        icon: "Calculator" 
      },
      { 
        name: "Business Administration", 
        description: "MBA and business programs", 
        coursesCount: 20, 
        icon: "Briefcase" 
      },
    ];
    await Department.insertMany(departments);
    console.log('✅ Departments seeded (4 departments)');

    // Seed Faculty
    const faculty = [
      { 
        name: "Dr. Sarah Johnson", 
        designation: "Professor", 
        department: "Computer Science", 
        qualification: "PhD in CS, MIT", 
        email: "s.johnson@excellence.edu", 
        image: null 
      },
      { 
        name: "Dr. Michael Chen", 
        designation: "Associate Professor", 
        department: "Engineering", 
        qualification: "PhD in Mechanical Eng, Stanford", 
        email: "m.chen@excellence.edu", 
        image: null 
      },
    ];
    await Faculty.insertMany(faculty);
    console.log('✅ Faculty seeded (2 members)');

    // Seed News
    const news = [
      { 
        title: "New Library Wing Inaugurated", 
        excerpt: "State-of-the-art library facility with modern digital resources opens to students.",
        content: "The university celebrated the opening of a new library wing featuring cutting-edge technology and collaborative study spaces.",
        category: "Campus News",
        image: null,
        publishedAt: new Date()
      },
      { 
        title: "Research Grant Awarded", 
        excerpt: "$2M grant awarded for renewable energy research project.",
        content: "Excellence University's research team has been awarded a prestigious $2 million grant for groundbreaking renewable energy research.",
        category: "Research",
        image: null,
        publishedAt: new Date()
      },
    ];
    await News.insertMany(news);
    console.log('✅ News seeded (2 articles)');

    // Seed Events
    const events = [
      {
        title: "Annual Sports Day",
        date: "December 15, 2024",
        time: "9:00 AM - 5:00 PM",
        location: "Main Sports Complex",
        category: "Sports",
        image: null,
        createdAt: new Date()
      },
      {
        title: "Tech Symposium 2024",
        date: "December 10, 2024",
        time: "10:00 AM - 4:00 PM",
        location: "Auditorium Hall",
        category: "Academic",
        image: null,
        createdAt: new Date()
      },
    ];
    await Event.insertMany(events);
    console.log('✅ Events seeded (2 events)');

    console.log('\n🎉 Database seeded successfully!');
    console.log('📊 Total: 4 departments, 2 faculty, 2 news, 2 events\n');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
