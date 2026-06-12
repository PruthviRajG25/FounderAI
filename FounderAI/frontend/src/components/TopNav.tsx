import { Menu, Search, Bell, User } from 'lucide-react'

interface TopNavProps {
  onMenuClick: () => void
}

const TopNav = ({ onMenuClick }: TopNavProps) => {
  return (
    <div className="h-16 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
          <Menu size={20} />
        </button>
        <div className="hidden md:flex items-center gap-2 bg-gray-100 dark:bg-slate-700 px-4 py-2 rounded-lg">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none w-48"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
        </button>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
          <User size={20} />
        </button>
      </div>
    </div>
  )
}

export default TopNav
