import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg"></div>
          <span className="text-xl font-bold">FounderAI</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Button
            variant="outline"
            onClick={() => navigate('/auth')}
          >
            Sign In
          </Button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
