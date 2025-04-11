'use client'

import { useState } from 'react'

const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

type TimeRange = {
  start: string
  end: string
}

type DaySchedule = {
  day: string
  active: boolean
  ranges: TimeRange[]
}

type Props = {
  initialSchedule?: DaySchedule[]
  onChange: (schedule: DaySchedule[]) => void
}

export default function WeeklyScheduleEditor({ initialSchedule = [], onChange }: Props) {
  const [schedule, setSchedule] = useState<DaySchedule[]>(
    days.map(day => {
      const existing = initialSchedule.find(d => d.day === day)
      return (
        existing ?? {
          day,
          active: false,
          ranges: [{ start: '09:00', end: '18:00' }],
        }
      )
    })
  )

  const updateDay = (index: number, updates: Partial<DaySchedule>) => {
    const newSchedule = [...schedule]
    newSchedule[index] = { ...newSchedule[index], ...updates }
    setSchedule(newSchedule)
    onChange(newSchedule)
  }

  const updateRange = (dayIndex: number, rangeIndex: number, updated: Partial<TimeRange>) => {
    const newSchedule = [...schedule]
    const ranges = [...newSchedule[dayIndex].ranges]
    ranges[rangeIndex] = { ...ranges[rangeIndex], ...updated }
    newSchedule[dayIndex].ranges = ranges
    setSchedule(newSchedule)
    onChange(newSchedule)
  }

  const addRange = (dayIndex: number) => {
    const newSchedule = [...schedule]
    newSchedule[dayIndex].ranges.push({ start: '09:00', end: '12:00' })
    setSchedule(newSchedule)
    onChange(newSchedule)
  }

  const removeRange = (dayIndex: number, rangeIndex: number) => {
    const newSchedule = [...schedule]
    newSchedule[dayIndex].ranges.splice(rangeIndex, 1)
    setSchedule(newSchedule)
    onChange(newSchedule)
  }

  const setAllActive = (value: boolean) => {
    const newSchedule = schedule.map(day => ({
      ...day,
      active: value,
    }))
    setSchedule(newSchedule)
    onChange(newSchedule)
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <button
          onClick={() => setAllActive(true)}
          className="bg-green-600/50 text-white px-3 py-1 rounded"
        >
          Trabaja todos los días
        </button>
        <button
          onClick={() => setAllActive(false)}
          className="bg-red-600/50 text-white px-3 py-1 rounded"
        >
          No trabaja ningún día
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {schedule.map((day, dayIndex) => (
          <div key={day.day} className="cursor-pointer bg-white p-3 rounded-lg shadow  hover:bg-gray-50 transition">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-lg">{day.day}</h3>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={day.active}
                  onChange={() => updateDay(dayIndex, { active: !day.active })}
                />
                <span className="text-sm">Activo</span>
              </label>
            </div>

            {day.active ? (
              <>
                {day.ranges.map((range, rangeIndex) => (
                  <div key={rangeIndex} className="flex items-center gap-2 mb-2">
                    <input
                      type="time"
                      value={range.start}
                      onChange={e =>
                        updateRange(dayIndex, rangeIndex, { start: e.target.value })
                      }
                      className="border rounded px-2 py-1"
                    />
                    <span className="text-sm">a</span>
                    <input
                      type="time"
                      value={range.end}
                      onChange={e => updateRange(dayIndex, rangeIndex, { end: e.target.value })}
                      className="border rounded px-2 py-1"
                    />
                    {day.ranges.length > 1 && (
                      <button
                        onClick={() => removeRange(dayIndex, rangeIndex)}
                        className="text-red-600 hover:underline text-sm"
                      >
                        Quitar
                      </button>
                    )}
                  </div>
                ))}

                <button
                  onClick={() => addRange(dayIndex)}
                  className="text-blue-600 hover:underline text-sm mt-1"
                >
                  + Agregar horario
                </button>
              </>
            ) : (
              <p className="text-gray-500 text-sm italic">No trabaja este día</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
