# Echo – AI-Powered Social Media Autopilot

> **Echo** is a next-generation social media management and automation platform designed for modern creators, agencies, and marketing teams. Draft once, optimize with AI, and effortlessly schedule or distribute across all major social networks from a single unified pilot.

---

## 📸 Screenshots & Showcase

### 🏠 Landing Page
![Echo Landing Page](docs/screenshots/landing.png)

### 📊 Dashboard
![Echo Dashboard](docs/screenshots/dashboard.png)

### 🔐 Authentication Flow
| Sign In | Create Account |
| :---: | :---: |
| ![Sign In to Echo](docs/screenshots/signin.png) | ![Sign Up for Echo](docs/screenshots/signup.png) |

---

## 🌟 Key Features

### 🚀 Unified Multi-Platform Publishing
- Compose and distribute posts simultaneously across **Twitter / X**, **Instagram**, **LinkedIn**, **Threads**, **YouTube**, **TikTok**, and **Pinterest**.
- AI-tailored formatting, character count limits, and platform-specific media optimization.

### 📅 Smart Visual Calendar
- Interactive content queue with calendar views (weekly & monthly).
- Automatic timing recommendations to publish at peak engagement slots.
- Real-time status indicators: Draft, Scheduled, Published, and Failed.

### 🤖 Intelligent Auto-Reply Engine
- Automated inbound lead capture and audience engagement.
- Trigger-based rules for comments and incoming direct messages.
- AI-generated responses aligned with your brand voice.

### 📊 Real-Time Analytics & Platform Insights
- Unified dashboard tracking reach, engagement, published volume, and platform activity over the last 30 days.
- Visual comparative charts and failure diagnostic logs.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Lucide Icons](https://lucide.dev/)
- **Database & ORM**: [Neon Serverless PostgreSQL](https://neon.tech/) & [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication**: [Clerk](https://clerk.com/)
- **Background Jobs**: [Inngest](https://www.inngest.com/)
- **AI Engine**: [Google Gemini AI](https://deepmind.google/technologies/gemini/)
- **Media Hosting**: [ImageKit](https://imagekit.io/)
- **Charts**: [Recharts](https://recharts.org/)

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/nduchecp/echo.git
cd echo
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory and configure the required environment keys:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Neon PostgreSQL Database
DATABASE_URL=postgresql://...

# Google Gemini API
GEMINI_API_KEY=...

# Inngest
INNGEST_EVENT_KEY=...
INNGEST_SIGNING_KEY=...

# ImageKit
IMAGEKIT_PUBLIC_KEY=...
IMAGEKIT_PRIVATE_KEY=...
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/...
```

### 4. Database Setup
Push database migrations:
```bash
npx drizzle-kit push
```

### 5. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience **Echo**.

---

## 📁 Project Structure

```
├── app/
│   ├── (auth)/             # Authentication pages (Sign In & Sign Up)
│   ├── (dashboard)/        # Authenticated app workspace
│   │   ├── accounts/       # Connected social channels
│   │   ├── auto-reply/     # AI auto-reply rules engine
│   │   ├── calendar/       # Visual content calendar & scheduling
│   │   ├── compose/        # Multi-channel post composer
│   │   ├── dashboard/      # Overview metrics & activity
│   │   └── settings/       # Workspace & organization preferences
│   ├── components/         # Landing page modular components
│   ├── globals.css         # Global design tokens & styling
│   └── page.tsx            # High-conversion landing page
├── components/
│   ├── layout/             # Sidebar, Topbar, and Dashboard Shell
│   └── ui/                 # Reusable UI component library
├── docs/
│   └── screenshots/        # Project UI showcase images
├── lib/
│   ├── db/                 # Drizzle ORM schema & database connection
│   ├── gemini/             # Google Gemini AI helpers
│   ├── inngest/            # Background scheduled jobs & handlers
│   └── social/             # Social platform configurations & APIs
└── preview-server.mjs      # Fast standalone live preview server
```

---

## 📄 License

This project is licensed under the MIT License.
