'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function TurnDetailPage() {
  const { id } = useParams()
  const [turn, setTurn] = useState<any>(null)

  useEffect(() => {
   
    const fakeTurn = {
      id: 1,
      clientName: 'María Gómez',
      time: '10:00',
      service: 'Corte de pelo',
      status: 'confirmado',
      phone: '5491134567890',
      notes: 'Quiere que le corten las puntas y que no usen máquina',
    }

    setTurn(fakeTurn)
  }, [id])

  if (!turn) return <p>Cargando turno...</p>

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">Turno de {turn.clientName}</h1>
      <p><strong>Servicio:</strong> {turn.service}</p>
      <p><strong>Hora:</strong> {turn.time}</p>
      <p><strong>Estado:</strong> {turn.status}</p>
      <p><strong>Teléfono:</strong> {turn.phone}</p>
      <p><strong>Notas:</strong> {turn.notes}</p>

      {/* Acciones */}
      <div className="mt-4 space-x-2">
        <button className="bg-yellow-500 text-white px-3 py-1 rounded">Cambiar estado</button>
        <button className="bg-red-600 text-white px-3 py-1 rounded">Cancelar turno</button>
      </div>
    </div>
  )
}
