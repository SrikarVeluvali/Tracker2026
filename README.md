# 2026 Habit Tracker

A modern, mobile-first habit tracking application built with Next.js 14, TypeScript, and MongoDB. Track your daily habits, build streaks, and visualize your progress with beautiful analytics.

## Features

✨ **Core Features**
- 📱 Mobile-first responsive design
- ✅ Daily habit check-offs with animations
- 🔥 Streak tracking (current & best streaks)
- 📊 Full analytics dashboard with charts and heatmaps
- 🎨 Beautiful UI with light/dark theme support
- 🔐 Secure authentication with NextAuth.js

🎯 **Habit Management**
- Create, edit, and delete habits
- Organize by category (health, fitness, productivity, etc.)
- Color-coded habits for easy identification
- Archive habits without losing data
- Add notes and mood tracking to daily check-ins

📈 **Analytics**
- GitHub-style contribution heatmap for the year
- Weekly completion charts
- Monthly and weekly completion rates
- Habit category breakdown
- Total completions counter

🔐 **Authentication**
- Email/password registration and login
- Google OAuth integration
- GitHub OAuth integration
- Secure session management

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Authentication**: NextAuth.js v5
- **Database**: MongoDB with Mongoose ODM
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation
- **Deployment**: Vercel-ready

## Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account (free tier available)
- (Optional) Google and GitHub OAuth applications

## Getting Started

### 1. Setup Environment Variables

Create a `.env.local` file in the root directory:

```bash
# MongoDB Connection String
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tracker2026?retryWrites=true&w=majority

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-here

# OAuth Providers (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Structure

```
tracker2026/
├── src/
│   ├── app/              # Next.js app router
│   ├── components/       # Reusable React components
│   ├── lib/              # Utilities and config
│   ├── models/           # Mongoose schemas
│   ├── types/            # TypeScript types
│   ├── hooks/            # Custom React hooks
│   └── providers/        # Context providers
└── public/               # Static assets
```

## Quick Start

1. Clone and setup `.env.local` with your MongoDB URI and secrets
2. Run `npm install && npm run dev`
3. Open http://localhost:3000
4. Sign up and start creating habits!

## Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run linter
```

## Deployment to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

## License

MIT

---

**Build Better Habits in 2026** 🎯
