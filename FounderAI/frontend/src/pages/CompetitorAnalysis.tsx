import { motion } from 'framer-motion'
import { Users, Target, Award } from 'lucide-react'

interface Competitor {
  id: number
  name: string
  pricing: string
  strengths: string[]
  weaknesses: string[]
}

const competitors: Competitor[] = [
  {
    id: 1,
    name: 'ChatGPT',
    pricing: 'Free / $20/mo',
    strengths: ['Large user base', 'Advanced AI', 'Multi-modal'],
    weaknesses: ['Generic', 'No domain expertise', 'No business templates'],
  },
  {
    id: 2,
    name: 'Notion AI',
    pricing: 'Free / $8/mo',
    strengths: ['Workspace integration', 'Affordable', 'Popular'],
    weaknesses: ['Limited startup features', 'Passive AI', 'Steep learning curve'],
  },
  {
    id: 3,
    name: 'Traditional Consultants',
    pricing: '$10k-$100k+',
    strengths: ['Human expertise', 'Personalized', 'Network'],
    weaknesses: ['Expensive', 'Slow', 'Not scalable', '24/7 unavailable'],
  },
]

const CompetitorAnalysis = () => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-3">
        <Users size={32} className="text-red-600" />
        <h1 className="text-3xl font-bold">Competitor Analysis</h1>
      </div>

      {/* Competitive Advantage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-6 rounded-xl shadow-lg"
      >
        <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
          <Award size={24} />
          Your Competitive Advantage Score
        </h2>
        <div className="flex items-end gap-2">
          <span className="text-5xl font-bold">8.7</span>
          <span className="text-lg opacity-90 mb-2">/10</span>
        </div>
        <p className="text-sm opacity-90 mt-3">
          You're well-positioned with unique value propositions competitors lack
        </p>
      </motion.div>

      {/* Competitors Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-4 text-left font-bold">Company</th>
                <th className="px-6 py-4 text-left font-bold">Pricing</th>
                <th className="px-6 py-4 text-left font-bold">Strengths</th>
                <th className="px-6 py-4 text-left font-bold">Weaknesses</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((comp, idx) => (
                <motion.tr
                  key={comp.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-t border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50"
                >
                  <td className="px-6 py-4 font-bold">{comp.name}</td>
                  <td className="px-6 py-4 text-sm">{comp.pricing}</td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      {comp.strengths.map((s, i) => (
                        <div key={i} className="text-sm text-green-600 flex items-center gap-1">
                          ✓ {s}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      {comp.weaknesses.map((w, i) => (
                        <div key={i} className="text-sm text-red-600 flex items-center gap-1">
                          ✗ {w}
                        </div>
                      ))}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Gap Analysis */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Target size={24} />
          Market Gap Analysis
        </h2>
        <div className="space-y-4">
          {[
            { gap: 'No AI co-founder for startups', opportunity: 'Build dedicated startup AI platform' },
            { gap: 'Expensive consultants ($10k+)', opportunity: 'Offer affordable SaaS alternative' },
            { gap: 'Generic AI tools', opportunity: 'Domain-specific startup expertise' },
            { gap: 'No 24/7 founder support', opportunity: 'Always-on AI advisor availability' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border-l-4 border-orange-500 pl-4 py-2"
            >
              <div className="text-sm font-semibold text-orange-600 mb-1">Gap: {item.gap}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">→ {item.opportunity}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CompetitorAnalysis
