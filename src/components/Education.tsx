'use client'

import { Book, Heart, Zap } from 'lucide-react'

export default function Education() {
  const tips = [
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Por que se mover?",
      content: "Cada movimento que você faz é uma vitória contra o sedentarismo. Pequenos hábitos constroem grandes mudanças."
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-500" />,
      title: "Dica do dia",
      content: "Levante-se a cada hora para uma caminhada rápida de 2 minutos. É simples, mas transforma seu dia."
    },
    {
      icon: <Book className="h-8 w-8 text-blue-500" />,
      title: "Fato motivador",
      content: "Pessoas ativas têm 30% menos chances de desenvolver doenças cardíacas. Seu corpo agradece cada passo!"
    }
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
        <Book className="h-6 w-6 mr-2 text-blue-600" />
        Educação & Motivação
      </h2>

      <div className="space-y-6">
        {tips.map((tip, index) => (
          <div key={index} className="border-l-4 border-blue-500 pl-4 py-4">
            <div className="flex items-start space-x-3">
              {tip.icon}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{tip.title}</h3>
                <p className="text-gray-600 leading-relaxed">{tip.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <p className="text-blue-800 font-medium text-center">
          "A jornada de mil quilômetros começa com um único passo. Comece hoje!" 🌟
        </p>
      </div>
    </div>
  )
}