'use client'

import { Turn } from '@/lib/types'
import { Phone } from 'lucide-react'

type Props = {
  turn: Turn
  onClose: () => void
  onConfirm: (id: string) => void
  onCancel: (id: string) => void
  onReschedule: (id: string) => void
}

export default function TurnModal({ turn, onClose, onConfirm, onCancel, onReschedule }: Props) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-xl relative">
        <h2 className="text-xl font-semibold mb-4">Detalle del Turno</h2>

        <div className="space-y-2 text-sm text-gray-700">
          <p><span className="font-medium">Cliente:</span> {turn.clientName}</p>

          {turn.phone && (
            <p className="flex items-center gap-2">
              <span className="font-medium">Teléfono:</span>
              <a
                href={`https://wa.me/${turn.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 underline flex items-center gap-1"
              >
                <Phone className="w-4 h-4" /> {turn.phone}
              </a>
            </p>
          )}

          <p><span className="font-medium">Servicio:</span> {turn.service}</p>
          <p><span className="font-medium">Estado:</span> {turn.status}</p>

          {turn.note && (
            <p><span className="font-medium">Nota:</span> {turn.note}</p>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300">
            Cerrar
          </button>

          {turn.status === 'pendiente' && (
            <>
              <button
                onClick={() => onCancel(turn.id)}
                className="px-3 py-1 text-sm rounded bg-red-500 text-white hover:bg-red-600"
              >
                Cancelar
              </button>
              <button
                onClick={() => onConfirm(turn.id)}
                className="px-3 py-1 text-sm rounded bg-green-500 text-white hover:bg-green-600"
              >
                Confirmar
              </button>
            </>
          )}

          {turn.status === 'confirmado' && (
            <button
              onClick={() => onReschedule(turn.id)}
              className="px-3 py-1 text-sm rounded bg-blue-500 text-white hover:bg-blue-600"
            >
              Reagendar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
