'use client'

import { useState, useEffect } from 'react'
import { Trophy, Calendar, CheckCircle } from 'lucide-react'

interface Challenge {
  id: string
  title: string
  duration: number
  description: string
  reward: string
  progress: number
  completed: boolean
}

const challenges: Challenge[] = [
  {
    id: '1',
    title: 'Primeiros Passos',
    duration: 3,
    description: 'Complete 3 sessões de exercícios em 3 dias',
    reward: 'Badge Iniciante + 50 pontos',
    progress: 0,
    completed: false
  },
  {
    id: '2',
    title: 'Semana Ativa',
    duration: 7,
    description: 'Mantenha uma sequência de 7 dias com pelo menos 1 exercício',
    reward: 'Badge Semanal + 100 pontos',
    progress: 0,
    completed: false
  },
  {
    id: '3',
    title: 'Forte por 15',
    duration: 15,
    description: 'Complete 15 sessões em 15 dias',
    reward: 'Badge Quinzenal + 200 pontos',
    progress: 0,
    completed: false
  },
  {
    id: '4',
    title: 'Mês de Movimento',
    duration: 30,
    description: '30 dias de movimento consistente',
    reward: 'Badge Mensal + 500 pontos',
    progress: 0,
    completed: false
  },
  {
    id: '5',
    title: 'Mestre do Movimento',
    duration: 60,
    description: '60 dias de dedicação ao movimento',
    reward: 'Badge Mestre + 1000 pontos',
    progress: 0,
    completed: false
  }
]

export default function Challenges() {
  const [userChallenges, setUserChallenges] = useState(challenges)

  useEffect(() => {
    // Load challenge progress from localStorage
    const savedChallenges = localStorage.getItem('userChallenges')
    if (savedChallenges) {
      setUserChallenges(JSON.parse(savedChallenges))
    }
  }, [])

  const updateProgress = (challengeId: string) => {
    // In a real app, this would be based on actual user activity
    setUserChallenges(prev =>
      prev.map(challenge =>
        challenge.id === challengeId
          ? { ...challenge, progress: Math.min(challenge.progress + 1, challenge.duration) }
          : challenge
      )
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Desafios de Movimento</h1>
        <p className="text-gray-600">Complete desafios progressivos e ganhe recompensas. Cada desafio é uma vitória pessoal!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {userChallenges.map((challenge) => (
          <div key={challenge.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{challenge.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{challenge.description}</p>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  {challenge.duration} dias
                </div>
                <p className="text-sm text-green-600 font-medium">{challenge.reward}</p>
              </div>
              {challenge.completed ? (
                <CheckCircle className="h-8 w-8 text-green-500" />
              ) : (
                <Trophy className="h-8 w-8 text-gray-300" />
              )}
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progresso</span>
                <span>{challenge.progress}/{challenge.duration}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(challenge.progress / challenge.duration) * 100}%` }}
                ></div>
              </div>
            </div>

            {!challenge.completed && (
              <button
                onClick={() => updateProgress(challenge.id)}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 text-sm"
              >
                Atualizar Progresso
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">💪 Motivação Extra</h3>
        <p className="text-gray-700">Cada desafio completado é uma conquista. Comece pequeno, pense grande. Você consegue!</p>
      </div>
    </div>
  )
}