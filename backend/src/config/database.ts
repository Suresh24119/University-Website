import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    // Use 127.0.0.1 instead of localhost to avoid IPv6 issues
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/excellence_university';
    
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      family: 4, // Use IPv4, skip trying IPv6
    });
    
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
    console.log('  → Sign up: https://www.mongodb.com/cloud/atlas');
    console.log('  → Update .env with connection string\n');
    
    console.log('📖 See QUICK_FIX.md for detailed instructions');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    // Throw error to stop server startup
    throw new Error('MongoDB connection failed. Please start MongoDB and try again.');
  }
};

export default connectDB;
