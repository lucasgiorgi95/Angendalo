'use client'

import { useEffect, useState } from 'react'
import { Plus, ArrowLeft } from 'lucide-react'
import { supabase } from '@/lib/supabase'

type Service = {
    id: number
    name: string
    price: number
}

export default function ServicesSection() {
    const [services, setServices] = useState<Service[]>([])
    const [loading, setLoading] = useState(true)
    const [creating, setCreating] = useState(false)
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data: { user }, error: userError } = await supabase.auth.getUser()
                if (userError || !user) throw new Error('Usuario no autenticado')

                const { data, error } = await supabase
                    .from('services')
                    .select('*')
                    .eq('store_id', user.id)

                if (error) throw error

                setServices(data || [])
            } catch (err) {
                console.error('Error al cargar servicios:', err)
            } finally {
                setLoading(false)
            }
        }

        fetchServices()
    }, [])

    const handleCreate = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Usuario no autenticado')

            const { error } = await supabase.from('services').insert({
                name,
                price: parseFloat(price),
                store_id: user.id,
            })

            if (error) throw error

            // Volvemos a la vista de lista y reseteamos campos
            setCreating(false)
            setName('')
            setPrice('')
            setLoading(true)
            const { data } = await supabase
                .from('services')
                .select('*')
                .eq('store_id', user.id)
            setServices(data || [])
        } catch (err) {
            console.error('Error al crear servicio:', err)
        }
    }

    if (loading) return <p className="p-4">Cargando servicios...</p>

    return (
        <div className="relative">
            {!creating ? (
                <>
                    <h2 className="text-2xl font-bold mb-4">Servicios</h2>

                    {services.length === 0 ? (
                        <div className="text-center text-gray-500 mt-8">
                            <p>Actualmente no hay servicios cargados.</p>
                            <p className="mt-2">Usá el botón azul para agregar un nuevo servicio.</p>
                        </div>
                    ) : (
                        <ul className="space-y-4 mt-4">
                            {services.map(service => (
                                <li
                                    key={service.id}
                                    className="p-4 bg-white rounded-lg shadow flex justify-between items-center"
                                >
                                    <div>
                                        <p className="font-semibold">{service.name}</p>
                                        <p className="text-gray-500 text-sm">${service.price}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}

                    <button
                        onClick={() => setCreating(true)}
                        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <Plus size={28} />
                    </button>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center min-h-[70vh]">
                    <button
                        onClick={() => setCreating(false)}
                        className="flex items-center gap-1 text-blue-600 hover:underline mb-4 self-start px-4"
                    >
                        <ArrowLeft size={18} />
                        Volver
                    </button>
                    <h2 className="text-2xl font-bold mb-4">Nuevo Servicio</h2>

                    <div className="space-y-4 max-w-md w-full px-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nombre del servicio</label>
                            <input
                                value={name}
                                onChange={e => setName(e.target.value)}
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                type="text"
                                placeholder="Ej: Corte clásico"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Precio</label>
                            <input
                                value={price}
                                onChange={e => setPrice(e.target.value)}
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                type="number"
                                step="0.01"
                                placeholder="Ej: 3500"
                            />
                        </div>

                        <button
                            onClick={handleCreate}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium shadow"
                        >
                            Guardar servicio
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
