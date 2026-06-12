# FounderAI Project Structure

## Complete File Tree

```
FounderAI/
├── frontend/                          # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── button.tsx         # Base button component
│   │   │   │   └── toaster.tsx        # Toast notification component
│   │   │   ├── AIChat.tsx             # Main chat interface
│   │   │   ├── Navbar.tsx             # Landing page navbar
│   │   │   ├── Sidebar.tsx            # Dashboard sidebar navigation
│   │   │   └── TopNav.tsx             # Dashboard top navigation
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx        # Hero, features, pricing
│   │   │   ├── AuthPage.tsx           # Login/signup
│   │   │   ├── Dashboard.tsx          # Main app container
│   │   │   ├── MarketResearch.tsx     # TAM/SAM/SOM analysis
│   │   │   ├── CompetitorAnalysis.tsx # Competitor tracking
│   │   │   └── RevenueModels.tsx      # Pricing & revenue
│   │   ├── services/
│   │   │   ├── api.ts                 # Axios API client
│   │   │   └── supabase.ts            # Supabase client
│   │   ├── hooks/
│   │   │   ├── useDarkMode.ts         # Dark mode toggle
│   │   │   ├── useAsync.ts            # Async state management
│   │   │   └── index.ts               # Hook exports
│   │   ├── types/
│   │   │   └── index.ts               # TypeScript interfaces
│   │   ├── utils/
│   │   │   └── helpers.ts             # Helper functions
│   │   ├── App.tsx                    # Main App component
│   │   ├── App.css                    # App styles
│   │   ├── main.tsx                   # Entry point
│   │   └── index.css                  # Global styles
│   ├── index.html                     # HTML template
│   ├── package.json                   # Dependencies
│   ├── tsconfig.json                  # TypeScript config
│   ├── tsconfig.node.json             # Vite TypeScript config
│   ├── vite.config.ts                 # Vite build config
│   ├── tailwind.config.js             # TailwindCSS config
│   ├── postcss.config.js              # PostCSS config
│   ├── .eslintrc.cjs                  # ESLint config
│   ├── .env.example                   # Environment template
│   └── .gitignore
│
├── backend/                           # Express backend
│   ├── src/
│   │   ├── routes/                    # API route handlers
│   │   ├── services/
│   │   │   └── database.ts            # Supabase operations
│   │   ├── middleware/                # Express middleware
│   │   ├── types/                     # TypeScript interfaces
│   │   ├── utils/                     # Utility functions
│   │   └── index.ts                   # Server entry point
│   ├── package.json                   # Dependencies
│   ├── tsconfig.json                  # TypeScript config
│   ├── .eslintrc.json                 # ESLint config
│   ├── .env.example                   # Environment template
│   └── .gitignore
│
├── README.md                          # Project overview
├── SETUP.md                           # Setup & development guide
├── CHECKLIST.md                       # Development checklist
├── STRUCTURE.md                       # This file
└── .gitignore                         # Global gitignore
```

---

## 📁 Directory Breakdown

### `/frontend/src/components`
**Purpose**: Reusable React components

| File | Purpose |
|------|---------|
| `ui/button.tsx` | Styled button component with variants |
| `ui/toaster.tsx` | Toast notification system |
| `AIChat.tsx` | Chat interface with message display |
| `Navbar.tsx` | Landing page navigation |
| `Sidebar.tsx` | Dashboard left sidebar |
| `TopNav.tsx` | Dashboard top navigation bar |

### `/frontend/src/pages`
**Purpose**: Full page components for routing

| File | Route | Purpose |
|------|-------|---------|
| `LandingPage.tsx` | `/` | Public landing page |
| `AuthPage.tsx` | `/auth` | Login/signup page |
| `Dashboard.tsx` | `/dashboard` | Main app container |
| `MarketResearch.tsx` | `/dashboard/research` | Market analysis |
| `CompetitorAnalysis.tsx` | `/dashboard/competitors` | Competitor tracking |
| `RevenueModels.tsx` | `/dashboard/revenue` | Pricing strategy |

### `/frontend/src/services`
**Purpose**: External API and service integration

| File | Purpose |
|------|---------|
| `api.ts` | Axios instance with interceptors |
| `supabase.ts` | Supabase client initialization |

### `/frontend/src/hooks`
**Purpose**: Custom React hooks for reusable logic

| File | Purpose |
|------|---------|
| `useDarkMode.ts` | Dark/light mode toggle |
| `useAsync.ts` | Async operation state management |

### `/frontend/src/types`
**Purpose**: TypeScript interface definitions

| File | Contains |
|------|----------|
| `index.ts` | User, Startup, Blueprint, Competitor types |

### `/frontend/src/utils`
**Purpose**: Helper and utility functions

| File | Purpose |
|------|---------|
| `helpers.ts` | formatCurrency, formatDate, debounce, etc |

---

### `/backend/src`
**Purpose**: Express server and API logic

| Directory | Purpose |
|-----------|---------|
| `routes/` | API endpoint handlers |
| `services/` | Business logic and DB operations |
| `middleware/` | Express middleware (auth, logging) |
| `types/` | TypeScript interfaces |
| `utils/` | Helper functions |
| `index.ts` | Server entry point, route definitions |

---

## 🔄 Data Flow

```
User Input (Chat)
    ↓
Frontend: AIChat.tsx
    ↓
HTTP POST /api/chat (api.ts)
    ↓
Backend: index.ts (chat route)
    ↓
OpenAI API (GPT-4)
    ↓
Response Processing
    ↓
Supabase Insert (database.ts)
    ↓
JSON Response
    ↓
Frontend Display
    ↓
User Sees Blueprint
```

---

## 🎯 Component Hierarchy

```
App.tsx
├── <Router>
│   ├── <Route path="/" element={<LandingPage />} />
│   ├── <Route path="/auth" element={<AuthPage />} />
│   └── <Route path="/dashboard" element={<Dashboard />} />
│
├── Dashboard.tsx
│   ├── <Sidebar />
│   ├── <TopNav />
│   └── <AIChat />
│
└── <Toaster />
```

---

## 📦 Configuration Files

### Frontend

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite bundler & dev server config |
| `tsconfig.json` | TypeScript compiler options |
| `tailwind.config.js` | TailwindCSS theming |
| `postcss.config.js` | PostCSS processor config |
| `package.json` | Dependencies & scripts |

### Backend

| File | Purpose |
|------|---------|
| `tsconfig.json` | TypeScript compiler options |
| `package.json` | Dependencies & scripts |

---

## 🔐 Environment Variables

### Frontend (`.env`)
```
VITE_SUPABASE_URL          # Supabase project URL
VITE_SUPABASE_ANON_KEY     # Supabase anonymous key
VITE_API_URL               # Backend API URL
```

### Backend (`.env`)
```
PORT                       # Express server port
NODE_ENV                   # Environment (development/production)
SUPABASE_URL              # Supabase URL
SUPABASE_SERVICE_ROLE_KEY # Supabase service role key
OPENAI_API_KEY            # OpenAI API key
CORS_ORIGIN               # Allowed CORS origin
```

---

## 📊 Dependency Chart

### Frontend Dependencies
- **react**: Core UI framework
- **react-dom**: React DOM rendering
- **react-router-dom**: Client-side routing
- **@supabase/supabase-js**: Backend DB/Auth
- **axios**: HTTP client
- **framer-motion**: Animations
- **tailwindcss**: CSS framework
- **lucide-react**: Icons

### Backend Dependencies
- **express**: Web framework
- **openai**: GPT API client
- **@supabase/supabase-js**: Backend DB
- **cors**: CORS middleware
- **dotenv**: Environment variables

---

## 🚀 Build Artifacts

### Frontend
```
frontend/dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── vite.svg
```

### Backend
```
backend/dist/
├── index.js
├── services/
│   └── database.js
└── ...
```

---

## 📱 Pages & Routes

### Public Routes
- `/` → LandingPage
- `/auth` → AuthPage

### Protected Routes
- `/dashboard` → Dashboard
- `/dashboard/research` → MarketResearch
- `/dashboard/competitors` → CompetitorAnalysis
- `/dashboard/revenue` → RevenueModels
- More can be added...

---

## 🔌 API Endpoints

### Public
- `GET /api/health` → Server health check

### Chat
- `POST /api/chat` → Send message, get AI response

### Startup
- `POST /api/startup/generate` → Generate startup blueprint

---

## 🎨 Styling System

### TailwindCSS
- Configured with dark mode support
- Custom colors: Red, Orange, Blue
- Custom spacing and typography
- Responsive breakpoints: sm, md, lg, xl

### Color Palette
```
Primary:    Red (#EF4444)
Secondary:  Orange (#F97316)
Accent:     Blue (#3B82F6)
Success:    Green (#10B981)
Warning:    Yellow (#F59E0B)
Danger:     Red (#EF4444)
```

---

## 📝 File Naming Conventions

### Components
- PascalCase: `AIChat.tsx`, `Sidebar.tsx`
- One component per file
- Folder for shared components

### Hooks
- Prefix with `use`: `useDarkMode.ts`, `useAsync.ts`

### Services
- camelCase: `api.ts`, `database.ts`

### Utils
- camelCase: `helpers.ts`, `formatters.ts`

### Types
- Exported from `types/index.ts`
- PascalCase: `User`, `Startup`, `Blueprint`

---

## ✅ Ready to Develop!

The project is fully structured and ready for:
1. Installing dependencies
2. Configuring environment variables
3. Testing the frontend
4. Testing the backend
5. Integrating with Supabase
6. Adding more features

See **SETUP.md** for installation instructions.
See **CHECKLIST.md** for development tasks.
