import { motion } from 'framer-motion'
import { DollarSign, Zap, TrendingUp } from 'lucide-react'

const pricingModels = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    color: 'from-blue-500 to-blue-600',
    features: ['5 startup plans', 'Basic market research', 'Email support'],
  },
  {
    name: 'Professional',
    price: '$99',
    period: '/month',
    color: 'from-purple-500 to-purple-600',
    features: ['Unlimited plans', 'Advanced analytics', 'Priority support', 'PDF exports'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    color: 'from-orange-500 to-red-600',
    features: ['Everything in Pro', 'Custom integrations', 'Dedicated support', 'Team collaboration'],
  },
]

const RevenueModels = () => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-3">
        <DollarSign size={32} className="text-green-600" />
        <h1 className="text-3xl font-bold">Revenue Models</h1>
      </div>

      {/* Revenue Projections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg"
      >
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <TrendingUp size={24} />
          Revenue Projections
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { year: 'Year 1', revenue: '$250K', growth: '—' },
            { year: 'Year 2', revenue: '$2.5M', growth: '+900%' },
            { year: 'Year 3', revenue: '$15M', growth: '+500%' },
            { year: 'Year 5', revenue: '$100M', growth: '+566%' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-800 p-4 rounded-lg"
            >
              <div className="text-sm text-gray-600 dark:text-gray-300">{item.year}</div>
              <div className="text-2xl font-bold mt-2">{item.revenue}</div>
              <div className="text-xs text-green-600 mt-1">{item.growth}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Pricing Tiers */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Zap size={24} />
          Pricing Tiers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingModels.map((model, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: model.highlighted ? -10 : -5 }}
              className={`rounded-xl p-6 ${
                model.highlighted
                  ? `bg-gradient-to-br ${model.color} text-white shadow-2xl border-2 border-opacity-50`
                  : `bg-white dark:bg-slate-800 shadow-lg`
              }`}
            >
              <h3 className="text-2xl font-bold mb-2">{model.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">{model.price}</span>
                <span className="text-sm opacity-75">/{model.period}</span>
              </div>
              <ul className="space-y-3 mb-6">
                {model.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-lg">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  model.highlighted
                    ? 'bg-white text-purple-600 hover:bg-gray-100'
                    : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Monetization Opportunities */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Upsell Opportunities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'Pitch Deck AI', price: '+$49/mo', desc: 'Auto-generated pitch decks' },
            { name: 'Fundraising Suite', price: '+$99/mo', desc: 'Investor connections & templates' },
            { name: 'Team Collaboration', price: '+$199/mo', desc: 'Multi-user workspace' },
            { name: 'API Access', price: '+$299/mo', desc: 'Custom integrations' },
          ].map((upsell, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="border border-gray-300 dark:border-slate-600 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="font-bold">{upsell.name}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">{upsell.desc}</div>
              <div className="text-green-600 font-bold mt-2">{upsell.price}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RevenueModels
