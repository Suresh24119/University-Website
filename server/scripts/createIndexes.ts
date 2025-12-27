import mongoose from 'mongoose';
import dotenv from 'dotenv';
import News from '../models/News';
import Event from '../models/Event';
import EventRsvp from '../models/EventRsvp';
import ManagementProfile from '../models/ManagementProfile';
import AuditLog from '../models/AuditLog';

dotenv.config();

async function createIndexes() {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/excellence_university';
    
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB\n');

    console.log('📊 Creating indexes for News, Events, and Management models...\n');

    // Create indexes for News
    console.log('📰 Creating News indexes...');
    await News.createIndexes();
    const newsIndexes = await News.collection.getIndexes();
    console.log(`✅ News indexes created: ${Object.keys(newsIndexes).length} indexes`);
    console.log(`   - ${Object.keys(newsIndexes).join('\n   - ')}\n`);

    // Create indexes for Event
    console.log('📅 Creating Event indexes...');
    await Event.createIndexes();
    const eventIndexes = await Event.collection.getIndexes();
    console.log(`✅ Event indexes created: ${Object.keys(eventIndexes).length} indexes`);
    console.log(`   - ${Object.keys(eventIndexes).join('\n   - ')}\n`);

    // Create indexes for EventRsvp
    console.log('🎟️  Creating EventRsvp indexes...');
    await EventRsvp.createIndexes();
    const rsvpIndexes = await EventRsvp.collection.getIndexes();
    console.log(`✅ EventRsvp indexes created: ${Object.keys(rsvpIndexes).length} indexes`);
    console.log(`   - ${Object.keys(rsvpIndexes).join('\n   - ')}\n`);

    // Create indexes for ManagementProfile
    console.log('👥 Creating ManagementProfile indexes...');
    await ManagementProfile.createIndexes();
    const profileIndexes = await ManagementProfile.collection.getIndexes();
    console.log(`✅ ManagementProfile indexes created: ${Object.keys(profileIndexes).length} indexes`);
    console.log(`   - ${Object.keys(profileIndexes).join('\n   - ')}\n`);

    // Create indexes for AuditLog
    console.log('📝 Creating AuditLog indexes...');
    await AuditLog.createIndexes();
    const auditIndexes = await AuditLog.collection.getIndexes();
    console.log(`✅ AuditLog indexes created: ${Object.keys(auditIndexes).length} indexes`);
    console.log(`   - ${Object.keys(auditIndexes).join('\n   - ')}\n`);

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ All indexes created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    console.log('📊 Index Summary:');
    console.log(`   News: ${Object.keys(newsIndexes).length} indexes`);
    console.log(`   Event: ${Object.keys(eventIndexes).length} indexes`);
    console.log(`   EventRsvp: ${Object.keys(rsvpIndexes).length} indexes`);
    console.log(`   ManagementProfile: ${Object.keys(profileIndexes).length} indexes`);
    console.log(`   AuditLog: ${Object.keys(auditIndexes).length} indexes`);
    console.log(`   Total: ${
      Object.keys(newsIndexes).length +
      Object.keys(eventIndexes).length +
      Object.keys(rsvpIndexes).length +
      Object.keys(profileIndexes).length +
      Object.keys(auditIndexes).length
    } indexes\n`);

    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);

  } catch (error: any) {
    console.error('\n❌ Index creation failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

// Run the index creation function
createIndexes();
