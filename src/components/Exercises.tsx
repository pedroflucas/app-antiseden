'use client'

import { useState } from 'react'
import { Play, Clock, Flame } from 'lucide-react'

interface Exercise {
  id: string
  title: string
  duration: number
  type: string
  description: string
  steps: string[]
}

const exercises: Exercise[] = [
  {
    id: '1',
    title: 'Alongamentos Matinais',
    duration: 3,
    type: 'Alongamento',
    description: 'Comece o dia com flexibilidade',
    steps: [
      'Sente-se ereto na cadeira',
      'Estique os braços para cima por 20 segundos',
      'Incline o tronco para os lados',
      'Gire o pescoço suavemente'
    ]
  },
  {
    id: '2',
    title: 'Mobilidade de Escritório',
    duration: 5,
    type: 'Mobilidade',
    description: 'Movimentos discretos para o trabalho',
    steps: [
      'Levante-se e sente-se 10 vezes',
      'Gire os tornozelos em círculos',
      'Abra e feche as mãos rapidamente',
      'Role os ombros para trás'
    ]
  },
  {
    id: '3',
    title: 'Energia Rápida',
    duration: 7,
    type: 'Cardio Leve',
    description: 'Aumente sua energia em minutos',
    steps: [
      'Marche no lugar por 1 minuto',
      'Agachamentos leves: 10 repetições',
      'Polichinelos suaves: 20 segundos',
      'Respiração profunda para recuperar'
    ]
  },
  {
    id: '4',
    title: 'Pausa Ativa',
    duration: 4,
    type: 'Mobilidade',
    description: 'Quebre a rotina sedentária',
    steps: [
      'Levante-se e estique as pernas',
      'Toque os dedos dos pés',
      'Gire a cintura suavemente',
      'Balance os braços'
    ]
  }
]

export default function Exercises() {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const startExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise)
    setIsPlaying(true)
    // In a real app, this would start a timer and guide through steps
  }

  const completeExercise = () => {
    setIsPlaying(false)
    setSelectedExercise(null)
    // Update user stats
    const stats = JSON.parse(localStorage.getItem('userStats') || '{}')
    stats.exercisesCompleted = (stats.exercisesCompleted || 0) + 1
    stats.points = (stats.points || 0) + 10
    localStorage.setItem('userStats', JSON.stringify(stats))
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Sessões Rápidas de Exercícios</h1>
        <p className="text-gray-600">Escolha uma sessão que se adapte ao seu momento. Cada uma dura de 3 a 7 minutos!</p>
      </div>

      {selectedExercise && isPlaying ? (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{selectedExercise.title}</h2>
          <div className="mb-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              <Clock className="h-3 w-3 mr-1" />
              {selectedExercise.duration} min
            </span>
          </div>
          <p className="text-gray-700 mb-4">{selectedExercise.description}</p>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6">
            {selectedExercise.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
          <button
            onClick={completeExercise}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700"
          >
            Concluir Exercício
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exercises.map((exercise) => (
            <div key={exercise.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{exercise.title}</h3>
                  <p className="text-gray-600 text-sm">{exercise.description}</p>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  <Clock className="h-3 w-3 mr-1" />
                  {exercise.duration} min
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{exercise.type}</span>
                <button
                  onClick={() => startExercise(exercise)}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Começar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-blue-50 rounded-lg p-6">
        <div className="flex items-center mb-2">
          <Flame className="h-5 w-5 text-orange-500 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Dica do dia</h3>
        </div>
        <p className="text-gray-700">Lembre-se: consistência é mais importante que intensidade. Mesmo 3 minutos por dia fazem diferença!</p>
      </div>
    </div>
  )
}