'use client'

import { useState } from 'react'
import { ChevronRight, User, Target, Clock } from 'lucide-react'

interface OnboardingProps {
  onComplete: (data: any) => void
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    routine: '',
    goals: '',
    sedentaryLevel: ''
  })

  const steps = [
    {
      title: 'Bem-vindo ao MoveMore!',
      content: 'Vamos começar sua jornada para mais movimento. Primeiro, qual é o seu nome?',
      icon: User,
      input: 'name',
      placeholder: 'Digite seu nome'
    },
    {
      title: 'Sua rotina diária',
      content: 'Como é um dia típico na sua vida? Trabalha em escritório, casa, ou outro?',
      icon: Clock,
      input: 'routine',
      placeholder: 'Ex: Trabalho em escritório das 9h às 17h'
    },
    {
      title: 'Seus objetivos',
      content: 'O que você quer alcançar com mais movimento?',
      icon: Target,
      input: 'goals',
      placeholder: 'Ex: Perder peso, ganhar energia, melhorar saúde'
    },
    {
      title: 'Nível de sedentarismo',
      content: 'Em uma escala de 1 a 5, quão sedentário você se considera?',
      icon: User,
      input: 'sedentaryLevel',
      type: 'select',
      options: [
        '1 - Muito ativo, movimento constante',
        '2 - Ativo, mas poderia melhorar',
        '3 - Moderado, movimento ocasional',
        '4 - Sedentário, pouco movimento',
        '5 - Muito sedentário, quase nenhum movimento'
      ]
    }
  ]

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      onComplete(formData)
    }
  }

  const handleInputChange = (value: string) => {
    setFormData({ ...formData, [steps[step].input]: value })
  }

  const currentStep = steps[step]
  const Icon = currentStep.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <Icon className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{currentStep.title}</h1>
          <p className="text-gray-600">{currentStep.content}</p>
        </div>

        <div className="mb-8">
          {currentStep.type === 'select' ? (
            <select
              value={formData[currentStep.input as keyof typeof formData]}
              onChange={(e) => handleInputChange(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Selecione uma opção</option>
              {currentStep.options?.map((option, index) => (
                <option key={index} value={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={formData[currentStep.input as keyof typeof formData]}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder={currentStep.placeholder}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          )}
        </div>

        <button
          onClick={handleNext}
          disabled={!formData[currentStep.input as keyof typeof formData]}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {step < steps.length - 1 ? 'Próximo' : 'Começar minha jornada'}
          <ChevronRight className="h-5 w-5 ml-2" />
        </button>

        <div className="mt-4 flex justify-center">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-8 mx-1 rounded-full ${
                index <= step ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}