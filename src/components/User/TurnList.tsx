'use client'

import { useEffect, useState } from 'react'
import TurnItem from './TurnItem'
import { Turn } from '@/lib/types'

export default function TurnList() {
  const [turns, setTurns] = useState<Turn[]>([])

  useEffect(() => {
    const fakeData: Turn[] = [
      {
        id: '1',
        clientName: 'María Gómez',
        time: '10:00',
        service: 'Corte de pelo',
        status: 'confirmado',
        phone: '5491134567890',
      },
      {
        id: '2',
        clientName: 'Juan Pérez',
        time: '11:30',
        service: 'Coloración',
        status: 'pendiente',
      },
      {
        id: '3',
        clientName: 'Ana Martínez',
        time: '13:00',
        service: 'Peinado',
        status: 'cancelado',
      },
    ]
    setTurns(fakeData)
  }, [])

  if (!turns.length) {
    return <p className="text-center text-gray-500 mt-4">No hay turnos para hoy</p>
  }

  return (
    <div className="mt-4 space-y-3 px-2 sm:px-4">
      {turns.map((turn) => (
        <TurnItem key={turn.id} turn={turn} />
      ))}
    </div>
  )
}
