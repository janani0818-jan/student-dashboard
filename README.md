# Lumina — Student Learning Dashboard

A production-quality futuristic student dashboard built with Next.js 15, Supabase, Framer Motion, and Tailwind CSS.

![Dashboard Preview](https://placeholder.com/dashboard-preview.png)

## ✨ Features

- **Bento grid layout** with hero tile, course cards, stats, and activity graph
- **Framer Motion animations** — staggered entrance, spring hover, layoutId sidebar highlight, animated progress bars
- **Server-side data fetching** via React Server Components + Supabase
- **Dynamic icon system** — Lucide icons loaded from database `icon_name` field
- **Responsive design** — desktop sidebar, tablet icon rail, mobile bottom nav
- **GPU-safe animations** — only `transform`, `opacity`, `filter` animated (no layout shifts)
- **Dark mode** — cinematic deep dark with grain texture, glassmorphism, ambient glows
- **Loading skeletons** — pulse shimmer matching final layout
- **Error boundaries** — graceful fallback with retry

## 🏗 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Database | Supabase (PostgreSQL) |
| Icons | Lucide React |

## 📂 Project Structure

```
student-dashboard/
├── app/
│   ├── globals.css          # Design tokens, grain texture, glass utilities
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Server Component — fetches courses
│   ├── loading.tsx          # Skeleton UI
│   └── error.tsx            # Error boundary
├── components/
│   └── dashboard/
│       ├── DashboardShell.tsx  # Client layout (sidebar state)
│       ├── Sidebar.tsx         # Desktop sidebar with layoutId animation
│       ├── BottomNav.tsx       # Mobile bottom navigation
│       ├── BentoGrid.tsx       # Staggered grid orchestrator
│       ├── HeroTile.tsx        # Animated greeting + streak
│       ├── CourseCard.tsx      # Progress bar + hover effects
│       ├── ActivityTile.tsx    # GitHub-style contribution graph
│       └── StatsTile.tsx       # Stat display cards
├── lib/
│   ├── supabase/
│   │   ├── server.ts        # Server-side Supabase client (SSR cookies)
│   │   ├── client.ts        # Browser Supabase client
│   │   └── queries.ts       # Typed data fetching functions
│   ├── getIcon.tsx          # Dynamic Lucide icon resolver
│   └── activityData.ts      # Activity graph data generator
├── types/
│   └── index.ts             # Shared TypeScript types
├── supabase/
│   └── migrations/
│       └── 001_create_courses.sql
├── .env.example
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### 1. Clone and install

```bash
git clone <your-repo>
cd student-dashboard
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Open the SQL editor and run `supabase/migrations/001_create_courses.sql`
3. Copy your project URL and anon key

### 3. Environment variables

```bash
cp .env.example .env.local
```

Fill in your values:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deploy to Vercel

```bash
npx vercel
```

Add environment variables in the Vercel dashboard. The app auto-revalidates course data every 60 seconds (`export const revalidate = 60`).

## 🎨 Design System

### Colors
- **Background**: `#080810` → `#0d0d1a` → `#111120` → `#161628`
- **Accents**: Violet `#7c5cfc`, Blue `#4f8eff`, Cyan `#22d3ee`, Purple `#a855f7`
- **Text**: Primary `#f0f0ff`, Secondary `#9090b0`, Muted `#50506a`

### Typography
- **Display**: Syne (headings, numbers)
- **Body**: DM Sans (UI text)
- **Mono**: DM Mono (code)

### Animation Principles
- Only animate `transform`, `opacity`, `filter` — never layout properties
- Spring config: `stiffness: 300, damping: 20-28`
- Stagger children: `0.08s` delay increment
- Progress bars: `scaleX` from `0` to `progress/100` via `useInView`

## 📊 Database Schema

```sql
create table public.courses (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  progress    integer not null default 0,
  icon_name   text not null default 'BookOpen',
  created_at  timestamptz not null default now()
);
```

### Supported `icon_name` values
`Rocket`, `Sparkles`, `Code2`, `Zap`, `BookOpen`, `Layers`, `Globe`, `Terminal`, `Cpu`, `Database`, `Layout`, `Palette`, `Brain`, `FlaskConical`, `Music`, `Camera`

## 🔒 Security

- Supabase Row Level Security (RLS) enabled on all tables
- Public read policy for courses (students can view course catalog)
- `SUPABASE_SERVICE_ROLE_KEY` never exposed to browser
- All sensitive env vars are server-only

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| Mobile `< 768px` | Single column, bottom navigation |
| Tablet `768px–1280px` | 2-column grid, collapsible sidebar |
| Desktop `> 1280px` | 3-column bento, full sidebar |
