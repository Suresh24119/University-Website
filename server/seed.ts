import mongoose from 'mongoose';
import Department from './models/Department';
import Faculty from './models/Faculty';
import News from './models/News';
import Event from './models/Event';
import User from './models/User';
import Course from './models/Course';

const seedDatabase = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/excellence_university';
    await mongoose.connect(mongoURI, {
      family: 4, // Use IPv4
    } as any);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Department.deleteMany({});
    await Faculty.deleteMany({});
    await News.deleteMany({});
    await Event.deleteMany({});
    await Course.deleteMany({});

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

    const news = [
      { 
        title: "New Library Wing Inaugurated", 
        slug: "new-library-wing-inaugurated",
        summary: "State-of-the-art library facility with modern digital resources opens to students.",
        content: "The university celebrated the opening of a new library wing featuring cutting-edge technology and collaborative study spaces.",
        status: "published",
        published_at: new Date(),
        tags: ["campus", "library", "facilities"]
      },
      { 
        title: "Research Grant Awarded", 
        slug: "research-grant-awarded",
        summary: "$2M grant awarded for renewable energy research project.",
        content: "Excellence University's research team has been awarded a prestigious $2 million grant for groundbreaking renewable energy research.",
        status: "published",
        published_at: new Date(),
        tags: ["research", "grant", "energy"]
      },
    ];
    await News.insertMany(news);
    console.log('✅ News seeded (2 articles)');

    // Seed Events
    const events = [
      {
        title: "Annual Sports Day",
        slug: "annual-sports-day",
        description: "Join us for a day of athletic competitions and team spirit",
        location: "Main Sports Complex",
        is_online: false,
        start_time: new Date("2024-12-15T09:00:00"),
        end_time: new Date("2024-12-15T17:00:00"),
        capacity: 500,
        rsvp_enabled: true,
        assets: [],
        status: "published",
        createdAt: new Date()
      },
      {
        title: "Tech Symposium 2024",
        slug: "tech-symposium-2024",
        description: "Explore the latest trends in technology and innovation",
        location: "Auditorium Hall",
        is_online: false,
        start_time: new Date("2024-12-10T10:00:00"),
        end_time: new Date("2024-12-10T16:00:00"),
        capacity: 200,
        rsvp_enabled: true,
        assets: [],
        status: "published",
        createdAt: new Date()
      },
    ];
    await Event.insertMany(events);
    console.log('✅ Events seeded (2 events)');

    // Create faculty users for courses
    const facultyUsers = [
      {
        username: "sjohnson",
        email: "s.johnson@excellence.edu",
        password: "faculty123",
        role: "faculty",
        firstName: "Sarah",
        lastName: "Johnson",
        department: "Computer Science"
      },
      {
        username: "mchen",
        email: "m.chen@excellence.edu",
        password: "faculty123",
        role: "faculty",
        firstName: "Michael",
        lastName: "Chen",
        department: "Engineering"
      }
    ];

    // Create admin user for testing
    const adminUser = {
      username: "admin",
      email: "admin@excellence.edu",
      password: "admin123",
      role: "admin",
      firstName: "System",
      lastName: "Administrator",
      department: "Administration"
    };

    // Create admin user if doesn't exist
    const existingAdmin = await User.findOne({ email: adminUser.email });
    if (!existingAdmin) {
      const admin = new User(adminUser);
      await admin.save();
      console.log('✅ Admin user created (admin@excellence.edu / admin123)');
    } else {
      console.log('✅ Admin user already exists');
    }

    const createdFaculty = [];
    for (const facultyData of facultyUsers) {
      const existing = await User.findOne({ email: facultyData.email });
      if (!existing) {
        const user = new User(facultyData);
        await user.save();
        createdFaculty.push(user);
      } else {
        createdFaculty.push(existing);
      }
    }
    console.log('✅ Faculty users created (2 users)');

    // Seed Courses
    const courses = [
      {
        code: "CS101",
        name: "Introduction to Programming",
        description: "Learn the fundamentals of programming using Python. This course covers variables, data types, control structures, functions, and basic algorithms.",
        department: "Computer Science",
        credits: 3,
        semester: "Fall",
        year: 2024,
        instructor: createdFaculty[0]._id,
        instructorName: "Dr. Sarah Johnson",
        schedule: [
          { day: "Monday", startTime: "9:00 AM", endTime: "10:30 AM", room: "CS-101" },
          { day: "Wednesday", startTime: "9:00 AM", endTime: "10:30 AM", room: "CS-101" }
        ],
        capacity: 40,
        enrolled: 0,
        prerequisites: [],
        status: "active"
      },
      {
        code: "CS201",
        name: "Data Structures and Algorithms",
        description: "Advanced programming concepts including arrays, linked lists, stacks, queues, trees, graphs, and algorithm analysis.",
        department: "Computer Science",
        credits: 4,
        semester: "Spring",
        year: 2025,
        instructor: createdFaculty[0]._id,
        instructorName: "Dr. Sarah Johnson",
        schedule: [
          { day: "Tuesday", startTime: "10:00 AM", endTime: "11:30 AM", room: "CS-102" },
          { day: "Thursday", startTime: "10:00 AM", endTime: "11:30 AM", room: "CS-102" }
        ],
        capacity: 35,
        enrolled: 0,
        prerequisites: ["CS101"],
        status: "active"
      },
      {
        code: "ENG101",
        name: "Engineering Mechanics",
        description: "Fundamental principles of statics and dynamics. Study of forces, moments, equilibrium, and motion of particles and rigid bodies.",
        department: "Engineering",
        credits: 3,
        semester: "Fall",
        year: 2024,
        instructor: createdFaculty[1]._id,
        instructorName: "Dr. Michael Chen",
        schedule: [
          { day: "Monday", startTime: "2:00 PM", endTime: "3:30 PM", room: "ENG-201" },
          { day: "Wednesday", startTime: "2:00 PM", endTime: "3:30 PM", room: "ENG-201" }
        ],
        capacity: 30,
        enrolled: 0,
        prerequisites: [],
        status: "active"
      },
      {
        code: "CS301",
        name: "Database Management Systems",
        description: "Design and implementation of database systems. Topics include ER modeling, SQL, normalization, transactions, and NoSQL databases.",
        department: "Computer Science",
        credits: 3,
        semester: "Fall",
        year: 2024,
        instructor: createdFaculty[0]._id,
        instructorName: "Dr. Sarah Johnson",
        schedule: [
          { day: "Tuesday", startTime: "1:00 PM", endTime: "2:30 PM", room: "CS-103" },
          { day: "Thursday", startTime: "1:00 PM", endTime: "2:30 PM", room: "CS-103" }
        ],
        capacity: 30,
        enrolled: 0,
        prerequisites: ["CS201"],
        status: "active"
      },
      {
        code: "ENG202",
        name: "Thermodynamics",
        description: "Laws of thermodynamics, heat transfer, and energy systems. Applications in mechanical and chemical engineering.",
        department: "Engineering",
        credits: 4,
        semester: "Spring",
        year: 2025,
        instructor: createdFaculty[1]._id,
        instructorName: "Dr. Michael Chen",
        schedule: [
          { day: "Monday", startTime: "11:00 AM", endTime: "12:30 PM", room: "ENG-202" },
          { day: "Wednesday", startTime: "11:00 AM", endTime: "12:30 PM", room: "ENG-202" }
        ],
        capacity: 25,
        enrolled: 0,
        prerequisites: ["ENG101"],
        status: "active"
      }
    ];

    await Course.insertMany(courses);
    console.log('✅ Courses seeded (5 courses)');

    console.log('\n🎉 Database seeded successfully!');
    console.log('📊 Total: 4 departments, 2 faculty, 2 news, 2 events, 2 faculty users, 5 courses\n');
    console.log('📝 Faculty Login Credentials:');
    console.log('   Email: s.johnson@excellence.edu | Password: faculty123');
    console.log('   Email: m.chen@excellence.edu | Password: faculty123\n');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
