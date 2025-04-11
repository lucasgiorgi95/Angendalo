'use client'

import { Clock, Phone } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Turn } from '@/lib/types' 

interface TurnItemProps {
  turn: Turn
}

export default function TurnItem({ turn }: TurnItemProps) {
  const router = useRouter()

  const handleClick = () => {
    router.push(`/user/turns/${turn.id}`)
  }

  return (
    <div
      onClick={handleClick}
      className={`cursor-pointer bg-white p-3 rounded-lg shadow flex items-center justify-between hover:bg-gray-50 transition ${
        turn.status === 'cancelado' ? 'opacity-50 line-through' : ''
      }`}
    >
      <div>
        <p className="font-semibold text-gray-800">{turn.clientName}</p>
        <p className="text-sm text-gray-500">{turn.service}</p>
        <div className="flex items-center text-sm text-gray-600 mt-1">
          <Clock className="w-4 h-4 mr-1" />
          {turn.time}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {turn.phone && (
          <a
            href={`https://wa.me/${turn.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-green-600 hover:underline"
          >
            <Phone className="w-5 h-5" />
          </a>
        )}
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
      </div>
    </div>
  )
}
