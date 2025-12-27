import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    // Use 127.0.0.1 instead of localhost to avoid IPv6 issues
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/excellence_university';
    
    // Connection options - different for Atlas vs Local
    const isAtlas = mongoURI.includes('mongodb+srv');
    const options: any = {
      serverSelectionTimeoutMS: isAtlas ? 10000 : 5000, // 10s for Atlas, 5s for local
    };
    
    // Only use family:4 for local MongoDB
    if (!isAtlas) {
      options.family = 4; // Use IPv4, skip trying IPv6
    }
    
    await mongoose.connect(mongoURI, options);
    
    console.log('\n✅ MongoDB Connected Successfully');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected');
    });
    
    mongoose.connection.on('reconnected', () => {
      console.log('✅ MongoDB reconnected');
    });
    
  } catch (error: any) {
    console.error('\n❌ MongoDB Connection Failed!');
    console.error(`Error: ${error.message}\n`);
    
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔧 QUICK FIX - Choose one option:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    console.log('Option 1: Start MongoDB Service');
    console.log('  → Run as Admin: net start MongoDB');
    console.log('  → Or double-click: start-mongodb.bat\n');
    
    console.log('Option 2: Install MongoDB (if not installed)');
    console.log('  → Download: https://www.mongodb.com/try/download/community');
    console.log('  → Install with "Install as Service" checked\n');
    
    console.log('Option 3: Use MongoDB Atlas (Cloud - Free)');
    console.log('  → Already configured in .env');
    console.log('  → Check your Atlas cluster is running');
    console.log('  → Verify IP whitelist (0.0.0.0/0 for all IPs)\n');
    
    console.log('📖 See QUICK_FIX.md for detailed instructions');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    // Throw error to stop server startup
    throw new Error('MongoDB connection failed. Please start MongoDB and try again.');
  }
};

export default connectDB;
