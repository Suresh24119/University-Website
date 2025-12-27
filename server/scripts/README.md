# Database Scripts

## Available Scripts

### Seed News, Events & Management Data
```bash
npm run seed:news
```

Seeds the database with:
- 4 sample news articles (published, scheduled, draft, archived)
- 5 sample events (various dates and types)
- 5 management profiles (leadership team)
- Creates admin user if needed

**Safe to run multiple times** - skips if data already exists.

### Create Database Indexes
```bash
npm run indexes:create
```

Creates optimized indexes for:
- News (slug, status, published_at, full-text search)
- Event (slug, status, start_time, full-text search)
- EventRsvp (event_id, user_id, unique constraints)
- ManagementProfile (sort_order, visible, full-text search)
- AuditLog (actor_id, resource_type, TTL)

Shows detailed index summary after creation.

### Seed Original Data (Users, Courses, etc.)
```bash
npm run seed
```

Seeds the original database with users, courses, enrollments, etc.

## Script Details

### seedNewsEvents.ts
- Connects to MongoDB
- Checks for existing data
- Creates sample news, events, and management profiles
- Links to admin user
- Provides detailed console output

### createIndexes.ts
- Connects to MongoDB
- Creates all model indexes
- Verifies index creation
- Shows index summary with counts

## Environment Variables

Both scripts use:
```
MONGODB_URI=mongodb://127.0.0.1:27017/excellence_university
```

Or your MongoDB Atlas connection string from `.env`.

## Troubleshooting

### MongoDB Connection Failed
1. Start MongoDB: `net start MongoDB` (as admin)
2. Or use MongoDB Atlas (cloud)
3. Check `.env` for correct MONGODB_URI

### Duplicate Key Errors
- Slugs must be unique
- User emails must be unique
- Event RSVPs are unique per user/event

### Index Creation Fails
- Ensure MongoDB is running
- Check for existing conflicting indexes
- Drop collection and recreate if needed

## Manual Database Operations

### View Collections
```bash
mongosh excellence_university
show collections
```

### Query Data
```javascript
// Published news
db.news.find({ status: 'published' })

// Upcoming events
db.events.find({ 
  start_time: { $gte: new Date() }, 
  status: 'published' 
}).sort({ start_time: 1 })

// Visible management profiles
db.managementprofiles.find({ visible: true }).sort({ sort_order: 1 })

// Recent audit logs
db.auditlogs.find().sort({ createdAt: -1 }).limit(10)
```

### Check Indexes
```javascript
db.news.getIndexes()
db.events.getIndexes()
db.eventrsvps.getIndexes()
db.managementprofiles.getIndexes()
db.auditlogs.getIndexes()
```

### Drop and Recreate
```javascript
// Drop collections (careful!)
db.news.drop()
db.events.drop()
db.eventrsvps.drop()
db.managementprofiles.drop()

// Then run seed script again
```

## Next Steps

After seeding:
1. Implement admin API routes (`server/routes/admin/`)
2. Create admin UI components (`client/src/pages/admin/`)
3. Add Bull workers for scheduled publishing
4. Implement S3 file uploads
5. Add email notifications
