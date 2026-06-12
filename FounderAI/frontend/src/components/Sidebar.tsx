import { ChevronLeft, LogOut, Settings, Home, MessageSquare, TrendingUp, Users, DollarSign, Megaphone, BookOpen, Rocket, FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  open: boolean
  onToggle: () => void
  activeItem: string
  onSelectActiveItem: (id: string) => void
}

const Sidebar = ({ open, onToggle, activeItem, onSelectActiveItem }: SidebarProps) => {
  const navigate = useNavigate()

  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', href: '#' },
    { id: 'chat', icon: MessageSquare, label: 'AI Founder Chat', href: '#' },
    { id: 'research', icon: TrendingUp, label: 'Market Research', href: '#' },
    { id: 'competitors', icon: Users, label: 'Competitors', href: '#' },
    { id: 'revenue', icon: DollarSign, label: 'Revenue Models', href: '#' },
    { id: 'marketing', icon: Megaphone, label: 'Marketing Studio', href: '#' },
    { id: 'content', icon: BookOpen, label: 'Content Studio', href: '#' },
    { id: 'launch', icon: Rocket, label: 'Launch Plans', href: '#' },
    { id: 'documents', icon: FileText, label: 'Documents', href: '#' },
  ]

  return (
    <div
      className={`${
        open ? 'w-64' : 'w-20'
      } h-screen bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 flex flex-col transition-all duration-300 shadow-lg`}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-200 dark:border-slate-700">
        {open && <span className="font-bold text-lg">FounderAI</span>}
        <button
          onClick={onToggle}
          className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
        >
          <ChevronLeft size={20} className={open ? '' : 'rotate-180'} />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-2 px-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onSelectActiveItem(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                activeItem === item.id
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                  : 'hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              <Icon size={20} />
              {open && <span>{item.label}</span>}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-slate-700 space-y-2">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700">
          <Settings size={20} />
          {open && <span>Settings</span>}
        </button>
        <Button
          variant="outline"
          className="w-full flex items-center gap-3"
          onClick={() => {
            localStorage.removeItem('authToken')
            navigate('/')
          }}
        >
          <LogOut size={20} />
          {open && <span>Logout</span>}
        </Button>
      </div>
    </div>
  )
}

export default Sidebar
