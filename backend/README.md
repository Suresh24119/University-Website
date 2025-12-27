# Excellence University - Backend API

Express + TypeScript + MongoDB backend API for Excellence University website.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 6+
- npm or yarn

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/excellence_university
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Start MongoDB

```bash
# Windows
net start MongoDB

# Or use the helper script from root
start-mongodb.bat
```

### Seed Database

```bash
npm run seed
```

This will populate the database with:
- 4 Departments
- 2 Faculty Members
- 2 News Articles
- 2 Events

### Development

```bash
npm run dev
```

API will run on: **http://localhost:5000**

### Build for Production

```bash
npm run build
```

### Run Production Build

```bash
npm start
```

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── models/          # Mongoose models
│   │   ├── User.ts
│   │   ├── ContactSubmission.ts
│   │   ├── Department.ts
│   │   ├── Faculty.ts
│   │   ├── News.ts
│   │   ├── Event.ts
│   │   └── Application.ts
│   ├── config/          # Configuration files
│   │   └── database.ts  # MongoDB connection
│   ├── routes.ts        # API routes
│   ├── storage.ts       # Database operations
│   ├── seed.ts          # Database seeding
│   └── index.ts         # Server entry point
├── shared/              # Shared types with frontend
│   └── schema.ts        # Zod validation schemas
├── .env                 # Environment variables
├── tsconfig.json        # TypeScript configuration
└── package.json
```

---

## 🛠️ Tech Stack

- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM
- **Zod** - Validation
- **CORS** - Cross-origin requests

---

## 📡 API Endpoints

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions

### Departments
- `GET /api/departments` - Get all departments
- `GET /api/departments/:id` - Get department by ID
- `POST /api/departments` - Create new department

### Faculty
- `GET /api/faculty` - Get all faculty members
- `GET /api/faculty/:id` - Get faculty member by ID
- `POST /api/faculty` - Create new faculty member

### News
- `GET /api/news` - Get all news items
- `GET /api/news/:id` - Get news item by ID
- `POST /api/news` - Create new news item

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create new event

### Applications
- `GET /api/applications` - Get all applications
- `GET /api/applications/:id` - Get application by ID
- `POST /api/applications` - Submit new application
- `PATCH /api/applications/:id/status` - Update application status

---

## 🗄️ Database Models

### User
```typescript
{
  username: string;
  password: string;
}
```

### ContactSubmission
```typescript
{
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: Date;
}
```

### Department
```typescript
{
  name: string;
  description: string;
  coursesCount: number;
  icon: string;
}
```

### Faculty
```typescript
{
  name: string;
  designation: string;
  department: string;
  qualification: string;
  email: string;
  image?: string;
}
```

### News
```typescript
{
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image?: string;
  publishedAt: Date;
}
```

### Event
```typescript
{
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image?: string;
  createdAt: Date;
}
```

### Application
```typescript
{
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  programType: string;
  programName: string;
  startTerm: string;
  highSchool: string;
  graduationYear: string;
  gpa: string;
  hasUndergrad: string;
  undergradInstitution?: string;
  undergradDegree?: string;
  undergradGPA?: string;
  statementOfPurpose: string;
  achievements?: string;
  status: string;
  createdAt: Date;
}
```

---

## 🔒 CORS Configuration

The API accepts requests from the frontend:

```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

---

## ✅ Validation

All inputs are validated using Zod schemas defined in `shared/schema.ts`.

Example:
```typescript
const data = insertContactSchema.parse(req.body);
```

---

## 📦 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production server
npm run seed     # Seed database
npm run check    # TypeScript type checking
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error

```
MongooseServerSelectionError: connect ECONNREFUSED
```

**Solution:**
1. Start MongoDB: `net start MongoDB`
2. Check MongoDB is installed
3. Verify MONGODB_URI in `.env`

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <process_id> /F

# Or change PORT in .env
```

### Import Errors

1. Check `@shared` path in `tsconfig.json`
2. Verify `shared/schema.ts` exists
3. Run `npm install`

---

## 🧪 Testing API

### Using curl:

```bash
# Get all departments
curl http://localhost:5000/api/departments

# Create contact submission
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","phone":"123","subject":"Test","message":"Hello"}'
```

### Using Postman:

Import the API endpoints and test each route.

---

## 🚀 Deployment

### Environment Variables

Set these in production:

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

### Build and Deploy

```bash
npm run build
npm start
```

### Recommended Platforms

- **Railway** - Easy deployment with MongoDB
- **Heroku** - Classic PaaS
- **DigitalOcean** - VPS hosting
- **AWS/GCP/Azure** - Cloud platforms

---

## 📚 Learn More

- [Express Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test all endpoints
4. Submit a pull request

---

## 📝 License

MIT License
