import express, { Express, Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { createClient } from '@supabase/supabase-js'
import OpenAI from 'openai'

dotenv.config()

const app: Express = express()
const port = process.env.PORT || 3000

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())

// Initialize Supabase - only if valid URL provided
let supabase: any = null
if (process.env.SUPABASE_URL && process.env.SUPABASE_URL.startsWith('http')) {
  supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  )
} else {
  console.warn('⚠️  Supabase not configured - set valid SUPABASE_URL in .env')
}

// Initialize OpenAI - only if API key provided
let openai: any = null
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  })
} else {
  console.warn('⚠️  OpenAI not configured - set OPENAI_API_KEY in .env')
}

// Types
interface StartupBlueprint {
  id: string
  name: string
  tagline: string
  pitch: string
  market: {
    tam: string
    sam: string
    som: string
  }
  competitors: Array<{
    name: string
    strengths: string[]
    weaknesses: string[]
  }>
  revenueModel: {
    pricing: string
    annualRecurring: string
  }
  launchStrategy: {
    prelaunch: string[]
    launch: string[]
    postlaunch: string[]
  }
}

// Helper function to generate startup blueprint using OpenAI
async function generateStartupBlueprint(idea: string): Promise<StartupBlueprint> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: `You are an expert startup consultant and co-founder advisor. Generate comprehensive startup blueprints based on ideas. Return valid JSON only.`,
      },
      {
        role: 'user',
        content: `Generate a complete startup blueprint for this idea: ${idea}. Include: startup name, tagline, elevator pitch, market analysis (TAM/SAM/SOM), 3 competitors with strengths/weaknesses, revenue model, and launch strategy. Return as valid JSON.`,
      },
    ],
    temperature: 0.7,
  })

  const content = response.choices[0].message.content || ''
  
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
  } catch (e) {
    console.error('Failed to parse OpenAI response:', e)
  }

  // Fallback blueprint
  return {
    id: Date.now().toString(),
    name: 'Your Startup',
    tagline: 'Transforming the industry',
    pitch: idea,
    market: { tam: '$1B', sam: '$100M', som: '$10M' },
    competitors: [
      { name: 'Competitor 1', strengths: ['Market share'], weaknesses: ['Pricing'] },
    ],
    revenueModel: { pricing: '$99/month', annualRecurring: '$1M' },
    launchStrategy: {
      prelaunch: ['Build landing page', 'Create waitlist'],
      launch: ['Product Hunt', 'LinkedIn'],
      postlaunch: ['Email campaigns', 'Growth loops'],
    },
  }
}

// Routes
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'OK' })
})

app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message } = req.body

    if (!message) {
      return res.status(400).json({ error: 'Message is required' })
    }

    // Generate startup blueprint
    const blueprint = await generateStartupBlueprint(message)

    // Format response
    let reply = `Great idea! Here's your startup blueprint:\n\n`
    reply += `**${blueprint.name}**\n`
    reply += `${blueprint.tagline}\n\n`
    reply += `**Elevator Pitch:** ${blueprint.pitch}\n\n`
    reply += `**Market Opportunity:**\n`
    reply += `- TAM: ${blueprint.market.tam}\n`
    reply += `- SAM: ${blueprint.market.sam}\n`
    reply += `- SOM: ${blueprint.market.som}\n\n`
    reply += `**Key Competitors:**\n`
    blueprint.competitors.forEach((comp) => {
      reply += `- ${comp.name}: ${comp.strengths.join(', ')}\n`
    })
    reply += `\n**Revenue Model:** ${blueprint.revenueModel.pricing}\n`
    reply += `**Annual Recurring Revenue:** ${blueprint.revenueModel.annualRecurring}\n`

    res.json({ reply, blueprint })
  } catch (error) {
    console.error('Error in /api/chat:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.post('/api/startup/generate', async (req: Request, res: Response) => {
  try {
    const { idea } = req.body

    if (!idea) {
      return res.status(400).json({ error: 'Idea is required' })
    }

    const blueprint = await generateStartupBlueprint(idea)

    res.json({ blueprint })
  } catch (error) {
    console.error('Error generating startup:', error)
    res.status(500).json({ error: 'Failed to generate startup blueprint' })
  }
})

app.listen(port, () => {
  console.log(`FounderAI Backend running on port ${port}`)
})
