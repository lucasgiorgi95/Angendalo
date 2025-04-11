'use client'

import { Turn } from '@/lib/types' 
import { Phone, Clock, Scissors } from 'lucide-react'

interface TurnDetailProps {
    turn: Turn
    onCancel: (id: number) => void
    onClose: () => void
    onReschedule: () => void
  }
  
export default function TurnDetail({ turn, onCancel, onReschedule, onClose }: TurnDetailProps) {
  return (
    <div className="p-4 bg-white rounded-xl shadow space-y-3">
      <h2 className="text-lg font-bold">Detalle del turno</h2>
      <p className="text-gray-700"><Scissors className="inline w-4 h-4 mr-1" /> {turn.service}</p>
      <p className="text-gray-700"><Clock className="inline w-4 h-4 mr-1" /> {turn.time}</p>
      {turn.phone && (
        <a href={`https://wa.me/${turn.phone}`} className="text-green-600 underline inline-flex items-center">
          <Phone className="w-4 h-4 mr-1" /> Contactar por WhatsApp
        </a>
      )}
      <div className="flex gap-2 mt-4">
        <button
          onClick={onReschedule}
          className="flex-1 bg-blue-600 text-white text-sm py-2 rounded-lg"
        >
          Reagendar
        </button>
        <button
  onClick={() => onCancel(Number(turn.id))}
  className="flex-1 bg-red-600 text-white text-sm py-2 rounded-lg"
>
  Cancelar
</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  )
}
