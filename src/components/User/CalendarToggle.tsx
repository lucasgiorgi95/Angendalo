'use client'

import { useState } from 'react'
import { Calendar, List } from 'lucide-react'

interface Props {
  onToggle: (view: 'list' | 'calendar') => void
  initialView?: 'list' | 'calendar'
}

export default function CalendarToggle({ onToggle, initialView = 'list' }: Props) {
  const [view, setView] = useState<'list' | 'calendar'>(initialView)

  const toggleView = () => {
    const newView = view === 'list' ? 'calendar' : 'list'
    setView(newView)
    onToggle(newView)
  }

  return (
    <button
      onClick={toggleView}
      className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-full shadow-sm text-sm text-gray-700 hover:bg-gray-200 transition"
    >
      {view === 'list' ? (
        <>
          <Calendar className="w-4 h-4" />
          Ver calendario
        </>
      ) : (
        <>
          <List className="w-4 h-4" />
          Ver lista
        </>
      )}
    </button>
  )
}
