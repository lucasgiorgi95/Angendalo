'use client'

import { Clock } from 'lucide-react'
import { Turn } from '@/lib/types'

interface TurnCardProps {
  turn: Turn
  onClick: () => void
}

export default function TurnCard({ turn, onClick }: TurnCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-xl shadow p-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
    >
      <div>
        <p className="font-semibold text-gray-800">{turn.clientName}</p>
        <p className="text-sm text-gray-500">{turn.service}</p>
        <div className="flex items-center text-sm text-gray-600 mt-1">
          <Clock className="w-4 h-4 mr-1" />
          {turn.time}
        </div>
      </div>
      <span
        className={`text-xs px-2 py-1 rounded-full capitalize ${
          turn.status === 'confirmado'
            ? 'bg-green-100 text-green-800'
            : turn.status === 'pendiente'
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-red-100 text-red-800'
        }`}
      >
        {turn.status}
      </span>
    </button>
  )
}
