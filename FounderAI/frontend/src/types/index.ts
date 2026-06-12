export interface User {
  id: string
  email: string
  name?: string
  avatar?: string
  created_at: string
}

export interface Startup {
  id: string
  user_id: string
  name: string
  tagline: string
  description: string
  status: 'draft' | 'published' | 'archived'
  blueprint: StartupBlueprint
  created_at: string
  updated_at: string
}

export interface StartupBlueprint {
  overview: StartupOverview
  market: MarketAnalysis
  competitors: Competitor[]
  revenue: RevenueModel
  marketing: MarketingStrategy
  launch: LaunchStrategy
  pitch: PitchDeck
}

export interface StartupOverview {
  name: string
  tagline: string
  pitch: string
  problem: string
  solution: string
  uniqueValueProp: string
}

export interface MarketAnalysis {
  tam: string
  sam: string
  som: string
  trends: string[]
  opportunities: string[]
  growth: string
}

export interface Competitor {
  id: string
  name: string
  pricing: string
  strengths: string[]
  weaknesses: string[]
  features: string[]
  positioning: string
}

export interface RevenueModel {
  pricing: string
  freemium?: string
  enterprise?: string
  annualPlan: string
  upsells: string[]
  projections: string
}

export interface MarketingStrategy {
  googleAds: CampaignTemplate
  metaAds: CampaignTemplate
  linkedinAds: CampaignTemplate
  emailCampaigns: CampaignTemplate
  coldOutreach: CampaignTemplate
  influencers: CampaignTemplate
}

export interface CampaignTemplate {
  objective: string
  audience: string
  messaging: string
  cta: string
  budget: string
}

export interface LaunchStrategy {
  prelaunch: PrelaunchPlan
  launch: LaunchPlan
  postlaunch: PostlaunchPlan
}

export interface PrelaunchPlan {
  landingPage: string
  waitlist: string
  community: string
}

export interface LaunchPlan {
  productHunt: string
  reddit: string
  linkedin: string
  twitter: string
}

export interface PostlaunchPlan {
  growthLoops: string[]
  referrals: string
  partnerships: string
}

export interface PitchDeck {
  problem: string
  solution: string
  market: string
  product: string
  businessModel: string
  team: string
  financials: string
}
