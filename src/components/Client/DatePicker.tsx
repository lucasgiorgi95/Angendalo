'use client'

import { DayPicker } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import { CalendarDays } from 'lucide-react'
import { es } from 'date-fns/locale'

type Props = {
  selectedDate: Date | null
  onSelect: (date: Date) => void
}

export default function DatePicker({ selectedDate, onSelect }: Props) {
  const today = new Date()

  return (
    <div className="my-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">Seleccioná una fecha</label>
      <div className="border rounded-lg p-4 shadow-sm relative">
        <DayPicker
          mode="single"
          selected={selectedDate ?? undefined}
          onSelect={(date) => {
            if (date) onSelect(date)
          }}
          locale={es}
          disabled={{ before: today }}
        />
        <CalendarDays className="absolute top-4 right-4 text-gray-400" size={20} />
      </div>
    </div>
  )
}
