# FounderAI

Your AI Co-Founder for Startup Success

## Overview

FounderAI is a premium SaaS web application that acts as an AI co-founder for entrepreneurs, startup founders, indie hackers, and small businesses. Transform any startup idea into a complete business strategy within minutes.

## Features

- **AI Founder Chat** - Have natural conversations with your startup consultant
- **Market Research** - Instant TAM, SAM, SOM analysis
- **Competitor Analysis** - Deep dive into competition with SWOT analysis
- **Revenue Models** - Generate pricing strategies and projections
- **Marketing Studio** - Create campaigns across all channels
- **Content Studio** - Generate blog posts, tweets, landing pages
- **Launch Strategies** - Go-to-market plans with Product Hunt strategies
- **Business Plan Generator** - Complete business plans exportable to PDF
- **Startup Score** - Evaluate market potential, scalability, competition

## Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **shadcn/ui** - Component library
- **React Router** - Navigation

### Backend
- **Node.js** - Runtime
- **Express** - API framework
- **TypeScript** - Type safety
- **OpenAI API** - AI/LLM integration
- **Supabase** - Backend as a service

### Infrastructure
- **Supabase** - Database, Auth, Real-time
- **OpenAI GPT-4** - AI models with structured outputs

## Project Structure

```
FounderAI/
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   ├── ui/         # Base UI components
│   │   │   ├── AIChat.tsx   # Chat interface
│   │   │   ├── Sidebar.tsx  # Navigation sidebar
│   │   │   ├── TopNav.tsx   # Top navigation
│   │   │   └── Navbar.tsx   # Landing page navbar
│   │   ├── pages/          # Page components
│   │   │   ├── LandingPage.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   └── AuthPage.tsx
│   │   ├── services/       # API & external services
│   │   │   ├── api.ts
│   │   │   └── supabase.ts
│   │   ├── hooks/          # Custom React hooks
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   │   └── database.ts
│   │   ├── middleware/     # Express middleware
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utilities
│   │   └── index.ts        # Entry point
│   ├── tsconfig.json
│   └── package.json
│
└── README.md
```

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- OpenAI API key

### Installation

1. **Clone and install dependencies**
```bash
cd frontend && npm install
cd ../backend && npm install
```

2. **Set up environment variables**

Frontend (`.env`):
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_API_URL=http://localhost:3000
```

Backend (`.env`):
```
PORT=3000
NODE_ENV=development
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
OPENAI_API_KEY=your_openai_key
CORS_ORIGIN=http://localhost:5173
```

3. **Run development servers**

Terminal 1 (Frontend):
```bash
cd frontend
npm run dev
```

Terminal 2 (Backend):
```bash
cd backend
npm run dev
```

Visit `http://localhost:5173` in your browser.

## API Endpoints

### Chat
- `POST /api/chat` - Send message to AI co-founder
  ```json
  { "message": "Build a SaaS for restaurants" }
  ```

### Startup
- `POST /api/startup/generate` - Generate startup blueprint
  ```json
  { "idea": "Your startup idea" }
  ```

## Demo Flow

1. User enters: "Build a SaaS for restaurants"
2. AI generates startup name, tagline, pitch
3. Market research shows TAM, SAM, SOM
4. Competitor analysis with 3 competitors
5. Revenue model with pricing
6. Launch strategy with timeline
7. Marketing campaign templates
8. Landing page copy generator
9. Pitch deck outline

Total time: 3-5 minutes

## Design Language

- Inspired by: Linear, Stripe, Vercel, Notion
- Premium, modern aesthetic
- Dark mode support
- Glassmorphism (light use)
- Focus on readability
- Investor-demo ready

## Authentication

Currently using Supabase Auth with:
- Email/password login
- Magic links
- OAuth providers (can be enabled)

## AI Agents Architecture

The system uses specialized agents:
1. **Market Research Agent** - Industry trends, TAM analysis
2. **Competitor Agent** - Discovery, SWOT analysis
3. **Revenue Agent** - Pricing models, projections
4. **Marketing Agent** - Campaign generation
5. **Content Agent** - Social media, blog content
6. **Launch Agent** - Go-to-market strategies

## Advanced Features (To Implement)

- [ ] Startup Score calculation
- [ ] PDF export for business plans
- [ ] Pitch deck PDF generation
- [ ] Founder workspace with folders
- [ ] Real-time collaboration
- [ ] Custom integrations
- [ ] Team management
- [ ] Analytics dashboard

## Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Railway, Render, or Heroku)
```bash
cd backend
npm run build
# Deploy dist/ folder
```

## Contributing

This is a hackathon project. Feel free to extend and improve!

## License

MIT

---

**Built with ❤️ for  founders**
