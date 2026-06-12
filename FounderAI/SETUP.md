# FounderAI - Setup & Development Guide

## ⚡ Quick Start (5 minutes)

### 1. Install Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### 2. Configure Environment Variables

**Frontend** - Create `frontend/.env`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_API_URL=http://localhost:3000
```

**Backend** - Create `backend/.env`:
```
PORT=3000
NODE_ENV=development
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
OPENAI_API_KEY=sk-your_key_here
CORS_ORIGIN=http://localhost:5173
```

### 3. Run Development Servers

**Terminal 1 - Frontend**:
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

**Terminal 2 - Backend**:
```bash
cd backend
npm run dev
# Runs on http://localhost:3000
```

### 4. Access the App
- **Landing Page**: http://localhost:5173
- **API Health**: http://localhost:3000/api/health

---

## 🔧 Prerequisites Setup

### Get Supabase Credentials

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → API
4. Copy your `URL` and `anon key`
5. Create a new service role key (Settings → API)

### Get OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Create an API key
3. Add billing method ($5 free credits)

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # Base UI components (button, toaster)
│   │   ├── AIChat.tsx    # Chat interface
│   │   ├── Sidebar.tsx   # Navigation
│   │   └── TopNav.tsx    # Header
│   ├── pages/            # Page components
│   │   ├── LandingPage.tsx
│   │   ├── Dashboard.tsx
│   │   ├── AuthPage.tsx
│   │   ├── MarketResearch.tsx
│   │   ├── CompetitorAnalysis.tsx
│   │   └── RevenueModels.tsx
│   ├── services/         # API calls
│   │   ├── api.ts       # Axios instance
│   │   └── supabase.ts  # Supabase client
│   ├── types/           # TypeScript interfaces
│   ├── utils/           # Helper functions
│   └── App.tsx          # Main component

backend/
├── src/
│   ├── index.ts         # Express server & routes
│   ├── services/
│   │   └── database.ts  # Supabase operations
│   └── types/           # TypeScript interfaces
```

---

## 🚀 Available Commands

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

### Backend
```bash
npm run dev          # Start dev server with ts-node
npm run build        # Compile TypeScript
npm run start        # Run compiled JavaScript
npm run lint         # Run ESLint
```

---

## 🧠 AI Agent Flow

When user sends: "Build a SaaS for restaurants"

```
User Input
    ↓
[API Route: /api/chat]
    ↓
OpenAI GPT-4 Processing
    ├── Market Research Agent
    ├── Competitor Agent
    ├── Revenue Agent
    ├── Marketing Agent
    └── Content Agent
    ↓
Structured Response
    ↓
Display on Dashboard
```

---

## 📊 API Endpoints

### Chat Endpoint
```
POST /api/chat
Content-Type: application/json

{
  "message": "Build a SaaS for restaurants"
}

Response:
{
  "reply": "Here's your startup blueprint...",
  "blueprint": {
    "id": "...",
    "name": "RestroAI",
    "tagline": "...",
    ...
  }
}
```

### Startup Generation
```
POST /api/startup/generate
Content-Type: application/json

{
  "idea": "Your startup idea"
}

Response:
{
  "blueprint": { ... }
}
```

### Health Check
```
GET /api/health

Response:
{
  "status": "OK"
}
```

---

## 🔐 Authentication Flow

1. User lands on landing page
2. Clicks "Start Building"
3. Goes to auth page
4. Signs up with email/password (Supabase)
5. Redirected to dashboard
6. Auth token stored in localStorage
7. Token sent with every API request

---

## 🎨 Styling Guide

### Color Palette
- **Primary**: Red (#EF4444)
- **Secondary**: Orange (#F97316)
- **Accent**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Background Light**: White
- **Background Dark**: Slate-950

### Component Naming
```
Button variants: default, outline, ghost
Sizes: sm, default, lg
```

---

## 🧪 Testing the Demo Flow

1. Open http://localhost:5173
2. Click "Start Building"
3. Enter email: `test@example.com`
4. Enter password: `test123`
5. Click "Sign In" (creates dummy session)
6. You're in dashboard
7. Type: "Build a SaaS for restaurants"
8. Wait for AI response
9. See startup blueprint generated

---

## 📦 Key Dependencies

### Frontend
- **react**: UI framework
- **react-router-dom**: Routing
- **framer-motion**: Animations
- **tailwindcss**: Styling
- **axios**: HTTP client
- **@supabase/supabase-js**: Database

### Backend
- **express**: Web framework
- **openai**: GPT integration
- **cors**: CORS handling
- **dotenv**: Environment variables
- **@supabase/supabase-js**: Database

---

## 🐛 Troubleshooting

### "Cannot find module '@/components/ui/button'"
Solution: Check tsconfig.json for path aliases. If missing, install is incomplete.

### CORS Error
Solution: Ensure `CORS_ORIGIN` in backend `.env` matches frontend URL.

### OpenAI API Error
Solution: Check API key validity, verify account has credits.

### Database Connection Error
Solution: Verify Supabase credentials, check network connectivity.

---

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Render/Fly.io)
```bash
cd backend
npm run build
# Deploy dist/ folder with environment variables
```

---

## 📈 Next Steps to Enhance

- [ ] Implement PDF export for business plans
- [ ] Add pitch deck generation
- [ ] Create founder workspace with folders
- [ ] Add real-time collaboration
- [ ] Implement custom integrations
- [ ] Add analytics dashboard
- [ ] Create team management UI
- [ ] Add email notifications

---

## 💡 Demo Tips

1. **For judges**: Focus on the AI chat experience
2. **Show speed**: Generate startup blueprint in <30 seconds
3. **Highlight uniqueness**: Show how it beats consultants
4. **Mention pricing**: $29/mo starter vs $10k consultant
5. **Quality**: Clean UI, smooth animations, premium feel

---

## 📞 Support

For issues:
1. Check API health: http://localhost:3000/api/health
2. Check console errors (browser dev tools)
3. Verify environment variables
4. Check network tab for API calls

---

**Happy building! 🚀**
