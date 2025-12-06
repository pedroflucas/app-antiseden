'use client'

import { useState, useEffect } from 'react'
import { Activity, Trophy, Target, BookOpen, User } from 'lucide-react'
import Onboarding from '@/components/Onboarding'
import Dashboard from '@/components/Dashboard'
import Exercises from '@/components/Exercises'
import Challenges from '@/components/Challenges'
import Ranking from '@/components/Ranking'
import Education from '@/components/Education'

export default function Home() {
  const [currentView, setCurrentView] = useState<'onboarding' | 'dashboard'>('onboarding')
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingCompleted = localStorage.getItem('onboardingCompleted')
    if (onboardingCompleted) {
      setCurrentView('dashboard')
      // Load user data from localStorage or Supabase
    }
  }, [])

  const handleOnboardingComplete = (data: any) => {
    setUserData(data)
    localStorage.setItem('onboardingCompleted', 'true')
    localStorage.setItem('userData', JSON.stringify(data))
    setCurrentView('dashboard')
  }

  if (currentView === 'onboarding') {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Activity className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">MoveMore</span>
            </div>
            <div className="flex space-x-8">
              <button onClick={() => setCurrentView('dashboard')} className="text-gray-500 hover:text-gray-700">
                <Activity className="h-6 w-6" />
              </button>
              <button onClick={() => setCurrentView('exercises')} className="text-gray-500 hover:text-gray-700">
                <Target className="h-6 w-6" />
              </button>
              <button onClick={() => setCurrentView('challenges')} className="text-gray-500 hover:text-gray-700">
                <Trophy className="h-6 w-6" />
              </button>
              <button onClick={() => setCurrentView('ranking')} className="text-gray-500 hover:text-gray-700">
                <User className="h-6 w-6" />
              </button>
              <button onClick={() => setCurrentView('education')} className="text-gray-500 hover:text-gray-700">
                <BookOpen className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {currentView === 'dashboard' && <Dashboard userData={userData} />}
        {currentView === 'exercises' && <Exercises />}
        {currentView === 'challenges' && <Challenges />}
        {currentView === 'ranking' && <Ranking />}
        {currentView === 'education' && <Education />}
      </main>
    </div>
  )
}