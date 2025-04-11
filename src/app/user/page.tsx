'use client'

import React, { useEffect, useState } from 'react'
import HeaderWithBanner from '@/components/User/HeaderWithBanner'
import TurnList from '@/components/User/TurnList'
import CalendarToggle from '@/components/User/CalendarToggle'
import { supabase } from '@/lib/supabase'

type Store = {
  id: number
  name: string
  banner_url: string
}

export default function ClientHome() {
  const [view, setView] = useState<'list' | 'calendar'>('list')
  const [store, setStore] = useState<Store | null>(null)
  const [loading, setLoading] = useState(true)
console.log(store?.banner_url);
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
      <section className="p-4">
        <h2 className="text-lg font-semibold mb-2 text-gray-700">Turnos de hoy</h2>
        <TurnList />
        <div className="flex justify-end">
          <CalendarToggle onToggle={setView} />
        </div>
        {/* {view === 'list' ? <TurnList /> : <CalendarView />} */}
      </section>
    </div>
  )
}
