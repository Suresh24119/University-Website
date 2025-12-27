# Excellence University - Frontend

React + TypeScript + Vite frontend application for Excellence University website.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Application will run on: **http://localhost:3000**

### Build for Production

```bash
npm run build
```

Output will be in `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── lib/            # Utility functions
│   ├── hooks/          # Custom React hooks
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── shared/             # Shared types with backend
├── public/             # Static assets
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration
├── tailwind.config.ts  # Tailwind CSS config
└── package.json
```

---

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Wouter** - Routing
- **React Query** - Data fetching
- **Radix UI** - Accessible components
- **Framer Motion** - Animations
- **React Hook Form** - Form handling
- **Zod** - Validation

---

## 🔌 API Integration

The frontend connects to the backend API running on `http://localhost:5000`.

### Proxy Configuration

Vite is configured to proxy API requests:

```typescript
// vite.config.ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    },
  },
}
```

### Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

---

## 📄 Available Pages

- `/` - Home page
- `/academics` - Academic departments
- `/academics/faculty` - Faculty members
- `/academics/courses` - Course listings
- `/admissions` - Admissions information
- `/admissions/apply` - Application form
- `/admissions/fees` - Fee structure
- `/student-life/clubs` - Student clubs
- `/student-life/events` - Campus events
- `/student-life/hostel` - Hostel facilities
- `/student-life/sports` - Sports facilities
- `/gallery` - Photo gallery
- `/placements` - Placement information
- `/news` - News and announcements
- `/contact` - Contact form
- `/admin` - Admin dashboard

---

## 🎨 Styling

### Tailwind CSS

The project uses Tailwind CSS for styling. Configuration in `tailwind.config.ts`.

### Theme

Supports light and dark themes using `next-themes`.

### Components

UI components from Radix UI and custom components in `src/components/ui/`.

---

## 📦 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run check    # TypeScript type checking
```

---

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `components.json` - Shadcn UI configuration

---

## 🐛 Troubleshooting

### API Calls Failing

1. Make sure backend is running on port 5000
2. Check proxy configuration in `vite.config.ts`
3. Verify VITE_API_URL in `.env`

### Build Errors

1. Clear node_modules: `rm -rf node_modules && npm install`
2. Clear Vite cache: `rm -rf node_modules/.vite`
3. Check TypeScript errors: `npm run check`

### Import Errors

1. Check path aliases in `tsconfig.json`
2. Verify `@shared` folder exists
3. Restart dev server

---

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [React Query](https://tanstack.com/query/latest)

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📝 License

MIT License
