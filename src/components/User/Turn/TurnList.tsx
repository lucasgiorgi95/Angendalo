'use client'

import { useEffect, useState } from 'react'
import TurnItem from './TurnItem'
import TurnModal from './TurnModal'
import { Turn } from '@/lib/types'

export default function TurnList() {
  const [turns, setTurns] = useState<Turn[]>([])
  const [selectedTurn, setSelectedTurn] = useState<Turn | null>(null)

  useEffect(() => {
    const fakeData: Turn[] = [
      {
        id: '1',
        clientName: 'María Gómez',
        time: '10:00',
        service: 'Corte de pelo',
        status: 'confirmado',
        phone: '5491134567890',
        note: 'Quiere un corte moderno'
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

  const handleConfirm = (id: string) => {
    setTurns(prev => prev.map(turn =>
      turn.id === id ? { ...turn, status: 'confirmado' } : turn
    ))
    setSelectedTurn(null)
  }

  const handleCancel = (id: string) => {
    setTurns(prev => prev.map(turn =>
      turn.id === id ? { ...turn, status: 'cancelado' } : turn
    ))
    setSelectedTurn(null)
  }

  const handleReschedule = (id: string) => {
    alert(`Función para reagendar turno con id: ${id}`)
    setSelectedTurn(null)
  }

  if (!turns.length) {
    return <p className="text-center text-gray-500 mt-4">No hay turnos para hoy</p>
  }

  return (
    <div className="mt-4 space-y-3 px-2 sm:px-4">
      {turns.map((turn) => (
        <TurnItem key={turn.id} turn={turn} onClick={() => setSelectedTurn(turn)} />
      ))}

      {selectedTurn && (
        <TurnModal
          turn={selectedTurn}
          onClose={() => setSelectedTurn(null)}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          onReschedule={handleReschedule}
        />
      )}
    </div>
  )
}
