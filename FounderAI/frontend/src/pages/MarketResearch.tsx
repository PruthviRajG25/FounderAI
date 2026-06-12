import { motion } from 'framer-motion'
import { TrendingUp, BarChart3 } from 'lucide-react'

const MarketResearch = () => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp size={32} className="text-blue-600" />
        <h1 className="text-3xl font-bold">Market Research</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          whileHover={{ y: -5 }}
          className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg"
        >
          <div className="text-sm opacity-90 mb-2">Total Addressable Market</div>
          <div className="text-3xl font-bold">$1.2B</div>
          <div className="text-xs opacity-75 mt-2">Market size</div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg"
        >
          <div className="text-sm opacity-90 mb-2">Serviceable Market</div>
          <div className="text-3xl font-bold">$200M</div>
          <div className="text-xs opacity-75 mt-2">SAM</div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-lg"
        >
          <div className="text-sm opacity-90 mb-2">Serviceable Obtainable</div>
          <div className="text-3xl font-bold">$20M</div>
          <div className="text-xs opacity-75 mt-2">SOM (Year 5)</div>
        </motion.div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <BarChart3 size={24} />
          Industry Trends
        </h2>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="text-green-600 font-bold mt-1">↑</span>
            <span>Growing adoption of AI-powered solutions in business operations</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-green-600 font-bold mt-1">↑</span>
            <span>Increased demand for startup acceleration tools</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-green-600 font-bold mt-1">↑</span>
            <span>Rising number of non-technical founders entering the market</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-green-600 font-bold mt-1">↑</span>
            <span>Growing shift towards AI co-founders and virtual advisors</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default MarketResearch
