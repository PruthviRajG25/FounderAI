import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import TopNav from '@/components/TopNav'
import AIChat from '@/components/AIChat'
import MarketResearch from '@/pages/MarketResearch'
import CompetitorAnalysis from '@/pages/CompetitorAnalysis'
import RevenueModels from '@/pages/RevenueModels'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeItem, setActiveItem] = useState('chat')
  const navigate = useNavigate()
  const token = localStorage.getItem('authToken')

  if (!token) {
    navigate('/auth')
    return null
  }

  const renderContent = () => {
    switch (activeItem) {
      case 'chat':
      case 'dashboard':
        return <AIChat />
      case 'research':
        return <MarketResearch />
      case 'competitors':
        return <CompetitorAnalysis />
      case 'revenue':
        return <RevenueModels />
      default:
        return (
          <div className="p-8 flex flex-col items-center justify-center h-full text-center space-y-4">
            <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300">Feature Coming Soon</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md">
              We are working hard to bring you the {activeItem.replace('-', ' ')} feature. Stay tuned!
            </p>
          </div>
        )
    }
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        activeItem={activeItem}
        onSelectActiveItem={setActiveItem}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}

export default Dashboard
