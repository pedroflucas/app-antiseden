'use client'

import { Star, User } from 'lucide-react'

export default function Ranking() {
  const users = [
    { name: "Você", points: 1250, position: 1 },
    { name: "Maria Silva", points: 1180, position: 2 },
    { name: "João Santos", points: 1050, position: 3 },
    { name: "Ana Costa", points: 980, position: 4 },
    { name: "Pedro Lima", points: 920, position: 5 }
  ]

  const getIcon = (position: number) => {
    switch (position) {
      case 1: return <Star className="h-6 w-6 text-yellow-500" />
      case 2: return <Star className="h-6 w-6 text-gray-400" />
      case 3: return <Star className="h-6 w-6 text-amber-600" />
      default: return <span className="text-gray-500 font-bold">{position}º</span>
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
        <Star className="h-6 w-6 mr-2 text-yellow-600" />
        Ranking da Comunidade
      </h2>

      <div className="space-y-4">
        {users.map((user, index) => (
          <div key={index} className={`flex items-center justify-between p-4 rounded-lg ${
            user.position === 1 ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
          }`}>
            <div className="flex items-center space-x-3">
              {getIcon(user.position)}
              <div>
                <p className="font-semibold text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-500">{user.points} pontos</p>
              </div>
            </div>
            {user.position === 1 && (
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                Líder!
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-blue-800 text-center">
          "Continue se movendo e suba no ranking! Cada exercício conta! 💪"
        </p>
      </div>
    </div>
  )
}