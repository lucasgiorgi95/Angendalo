'use client'

import { useState } from 'react'
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  subMonths,
  addMonths,
} from 'date-fns'
import { es } from 'date-fns/locale'

interface Turn {
  date: string
  label?: string
}

interface Props {
  turns?: Turn[]
  onSelectDate?: (date: Date) => void
}

export default function CalendarView({ turns = [], onSelectDate }: Props) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const startDate = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 })
  const endDate = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 })

  const days: JSX.Element[] = []
  let day = startDate

  while (day <= endDate) {
    const dayClone = day
    const turn = turns.find((t) => isSameDay(new Date(t.date), day))

    days.push(
      <div
        key={day.toISOString()}
        onClick={() => onSelectDate?.(dayClone)}
        className={`text-center text-sm rounded-md p-2 cursor-pointer transition-all ${
          isSameMonth(day, currentMonth) ? 'text-gray-800' : 'text-gray-400'
        } ${isSameDay(day, new Date()) ? 'bg-blue-100 font-semibold' : ''}
          ${turn ? 'bg-green-100 border border-green-400' : ''}
        `}
      >
        <div>{format(day, 'd')}</div>
        {turn && <div className="text-xs mt-1 text-green-700">{turn.label || 'Turno'}</div>}
      </div>
    )

    day = addDays(day, 1)
  }

  return (
    <div className="mt-4">
      <div className="flex justify-between items-center mb-2">
        <button
          onClick={() => setCurrentMonth(prev => subMonths(prev, 1))}
          className="text-sm text-gray-500 hover:underline"
        >
          ← Anterior
        </button>
        <h3 className="text-lg font-semibold">
          {format(currentMonth, 'MMMM yyyy', { locale: es })}
        </h3>
        <button
          onClick={() => setCurrentMonth(prev => addMonths(prev, 1))}
          className="text-sm text-gray-500 hover:underline"
        >
          Siguiente →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center text-xs text-gray-500 uppercase">
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2 mt-1">{days}</div>
    </div>
  )
}
