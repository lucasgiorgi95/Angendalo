'use client'

import { useEffect, useState } from 'react'
import WorkDaysEditor from './WorkDaysEditor'
import Link from 'next/link'

export default function WorkSchedulePage() {
  const [workDays, setWorkDays] = useState<string[]>([])
  const [startTime, setStartTime] = useState('09:00')
  const [endTime, setEndTime] = useState('18:00')

  const storeId = 1 // podrías pasarlo como prop si es necesario

  const handleSave = async () => {
    const res = await fetch('/api/store/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        store_id: storeId,
        work_days: workDays,
        start_time: startTime,
        end_time: endTime,
      }),
    })

    if (res.ok) alert('Horario guardado correctamente')
    else alert('Error al guardar')
  }

  return (
    <div className=" mx-auto space-y-6">
      <h2 className="text-2xl font-bold">Horario de trabajo</h2>
      <div>
        <WorkDaysEditor onChange={function (schedule: { day: string; active: boolean; ranges: { start: string; end: string }[] }[]): void {
                  throw new Error('Function not implemented.')
              } }  />
      </div>
      <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Guardar horario
      </button>
    </div>
  )
}
