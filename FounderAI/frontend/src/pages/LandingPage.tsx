import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import Navbar from '@/components/Navbar'

const LandingPage = () => {
  const navigate = useNavigate()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Navbar />
      
      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="pt-32 pb-20"
      >
        {/* Hero Section */}
        <motion.section variants={itemVariants} className="max-w-6xl mx-auto px-6 mb-20">
          <div className="text-center space-y-6">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Build Your Startup With AI
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From Idea to Launch Strategy in Minutes. Your AI Co-Founder is Ready.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button 
                size="lg" 
                className="bg-red-600 hover:bg-red-700 text-lg px-8"
                onClick={() => navigate('/auth')}
              >
                Start Building
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section variants={itemVariants} className="max-w-6xl mx-auto px-6 mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">Powerful Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-gray-200 dark:border-slate-700"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Pricing Section */}
        <motion.section variants={itemVariants} className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Simple Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className={`p-8 rounded-xl border-2 transition-all ${
                  plan.featured
                    ? 'bg-gradient-to-b from-red-600 to-orange-600 text-white border-red-600'
                    : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700'
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-3xl font-bold mb-4">{plan.price}</p>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j}>✓ {feature}</li>
                  ))}
                </ul>
                <Button 
                  className="w-full"
                  variant={plan.featured ? "default" : "outline"}
                  onClick={() => navigate('/auth')}
                >
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </motion.main>
    </div>
  )
}

const features = [
  { icon: '🧠', title: 'AI Co-Founder Chat', desc: 'Have conversations with your startup consultant 24/7' },
  { icon: '📊', title: 'Market Research', desc: 'Instant TAM, SAM, SOM analysis and trends' },
  { icon: '🎯', title: 'Competitor Analysis', desc: 'Deep dive into your competition with SWOT analysis' },
  { icon: '💰', title: 'Revenue Models', desc: 'Generate pricing strategies and projections' },
  { icon: '📱', title: 'Content Studio', desc: 'Create landing pages, tweets, blog posts in seconds' },
  { icon: '🚀', title: 'Launch Strategies', desc: 'Go-to-market plans with product hunt strategies' },
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$29/mo',
    featured: false,
    features: ['5 startup plans', 'Basic market research', 'Email support'],
  },
  {
    name: 'Pro',
    price: '$99/mo',
    featured: true,
    features: ['Unlimited startup plans', 'Advanced analytics', 'Priority support', 'PDF exports', 'Pitch deck generator'],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    featured: false,
    features: ['Everything in Pro', 'Custom integrations', 'Dedicated support', 'Team collaboration'],
  },
]

export default LandingPage
