// components/client/BookingForm.tsx

import { useState } from 'react'

interface Props {
  selectedTime: string;
  selectedService: string | null; // Add this line
  onSubmit: (data: { name: string; phone: string; note?: string }) => void;
}

export default function BookingForm({ selectedTime, onSubmit }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedTime || !name || !phone) return
    onSubmit({ name, phone, note })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-sm text-gray-600 mb-1">Nombre</label>
        <input
          type="text"
          className="w-full border rounded px-3 py-2 text-sm"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm text-gray-600 mb-1">Teléfono</label>
        <input
          type="tel"
          className="w-full border rounded px-3 py-2 text-sm"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm text-gray-600 mb-1">Nota (opcional)</label>
        <textarea
          className="w-full border rounded px-3 py-2 text-sm"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={!selectedTime}
        className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
      >
        Reservar turno a las {selectedTime ?? '...'}
      </button>
    </form>
  )
}
