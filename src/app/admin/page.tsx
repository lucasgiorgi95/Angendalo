'use client'

import { getClients } from '@/lib/fetchClients'
import { useEffect, useState } from 'react'

export default function AdminDashboardPage() {
  const [clients, setClients] = useState([])
  const [activeClients, setActiveClients] = useState([])
  const [inactiveClients, setInactiveClients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getClients()
      .then((data) => {
        setClients(data)

        const activos = data.filter((client: any) => client.status === 'active')
        const inactivos = data.filter((client: any) => client.status !== 'active')

        setActiveClients(activos)
        setInactiveClients(inactivos)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando estadísticas...</p>

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">Estadísticas globales</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">Clientes activos: {activeClients.length}</div>
        <div className="bg-white p-4 rounded shadow">Clientes inactivos: {inactiveClients.length}</div>
        <div className="bg-white p-4 rounded shadow">Total clientes: {clients.length}</div>
      </div>
    </div>
  )
}
