'use client'

import { useEffect, useState } from 'react'
import HeaderWithBanner from '@/components/User/HeaderWithBanner'
import TurnList from '@/components/User/Turn/TurnList'
import CalendarToggle from '@/components/User/CalendarToggle'
import { supabase } from '@/lib/supabase'
import WorkSchedulePage from './ConfigStore/WorkSchedulePage'
import { CalendarDays, CalendarClock, HandPlatter } from 'lucide-react'
import ServicesSection from './ConfigStore/ServicesSection'
import CalendarView from './CalendarView'

type Store = {
  id: number
  name: string
  banner_url: string
}

export default function UserHome() {
  const [view, setView] = useState<'list' | 'calendar'>('list')
  const [activeSection, setActiveSection] = useState<'home' | 'schedule' | 'services'>('home')
  const [store, setStore] = useState<Store | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStore = async () => {
      try {
        const { data: { user }, error } = await supabase.auth.getUser()
        if (error || !user) throw new Error('Usuario no autenticado')

        const res = await fetch(`/api/store/${user.id}`)
        const data = await res.json()
        if (!res.ok) throw new Error(data.error)

        setStore(data)
      } catch (err) {
        console.error('Error cargando la tienda:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchStore()
  }, [])

  if (loading) return <p className="p-4">Cargando tienda...</p>
  if (!store) return <p className="p-4 text-red-500">No se encontró la tienda.</p>

  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderWithBanner initialStore={store} />

      {/* Menú responsive */}
      <div className="flex justify-center gap-2 mt-4 px-4 sm:gap-4">
        <button
          onClick={() => setActiveSection('home')}
          className={`flex items-center justify-center gap-2 w-full sm:w-auto px-3 py-2 rounded-lg text-sm font-medium transition ${activeSection === 'home'
              ? 'bg-blue-600 text-white shadow'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
        >
          <CalendarDays size={18} />
          Turnos
        </button>
        <button
          onClick={() => setActiveSection('schedule')}
          className={`flex items-center justify-center gap-2 w-full sm:w-auto px-3 py-2 rounded-lg text-sm font-medium transition ${activeSection === 'schedule'
              ? 'bg-blue-600 text-white shadow'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
        >
          <CalendarClock size={18} />
          Horarios
        </button>
        <button
          onClick={() => setActiveSection('services')}
          className={`flex items-center justify-center gap-2 w-full sm:w-auto px-3 py-2 rounded-lg text-sm font-medium transition ${activeSection === 'services'
              ? 'bg-blue-600 text-white shadow'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
        >
          <HandPlatter size={18} />
          Servicios
        </button>
      </div>

      <section className="p-4">
        {activeSection === 'home' && (
          <>
            <h2 className="text-2xl font-bold">Turnos del día</h2>

            {view === 'list' ? <TurnList /> : <CalendarView />}

            <div className="flex justify-end mt-4">
              <CalendarToggle onToggle={setView} />
            </div>
          </>
        )}

        {activeSection === 'schedule' && <WorkSchedulePage />}
        {activeSection === 'services' &&
          <ServicesSection store={store} />
        }
      </section>
    </div>
  )
}
