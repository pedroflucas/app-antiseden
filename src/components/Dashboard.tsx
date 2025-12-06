'use client'

import { useState, useEffect } from 'react'
import { Trophy, Target, Calendar, TrendingUp, Heart } from 'lucide-react'

interface DashboardProps {
  userData: any
}

export default function Dashboard({ userData }: DashboardProps) {
  const [motivationalPhrase, setMotivationalPhrase] = useState('')
  const [stats, setStats] = useState({
    exercisesCompleted: 0,
    streakDays: 0,
    points: 0,
    challengesCompleted: 0
  })

  const phrases = [
    "Cada passo conta. Vamos começar hoje!",
    "Seu corpo agradece por cada movimento.",
    "Pequenas ações, grandes mudanças.",
    "Você é mais forte do que imagina.",
    "Movimento é vida. Vamos viver mais!",
    "Um exercício por dia mantém o sedentarismo longe.",
    "Seu futuro eu vai agradecer por hoje.",
    "Corpo em movimento, mente em paz."
  ]

  useEffect(() => {
    // Load user stats from localStorage or Supabase
    const savedStats = localStorage.getItem('userStats')
    if (savedStats) {
      setStats(JSON.parse(savedStats))
    }

    // Random motivational phrase
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)]
    setMotivationalPhrase(randomPhrase)
  }, [])

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Olá, {userData?.name || 'Usuário'}!
        </h1>
        <p className="motivational-text text-lg">{motivationalPhrase}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Target className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Exercícios</p>
              <p className="text-2xl font-bold text-gray-900">{stats.exercisesCompleted}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Sequência</p>
              <p className="text-2xl font-bold text-gray-900">{stats.streakDays} dias</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Trophy className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pontos</p>
              <p className="text-2xl font-bold text-gray-900">{stats.points}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Desafios</p>
              <p className="text-2xl font-bold text-gray-900">{stats.challengesCompleted}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Seu progresso hoje</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Movimento diário</span>
            <span className="text-sm text-gray-500">Meta: 30 min</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
          </div>
          <p className="text-sm text-gray-600">18 minutos completados</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Sugestão do dia</h2>
        <div className="flex items-center">
          <Heart className="h-6 w-6 text-red-500 mr-2" />
          <p className="text-gray-700">Que tal uma pausa para alongamentos? Apenas 3 minutos!</p>
        </div>
      </div>
    </div>
  )
}