'use client'
import { useState, useEffect } from 'react'
import { getClients } from '@/lib/fetchClients'
import Link from 'next/link'

export default function TableClients() {
    const [clients, setClients] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        getClients()
            .then(setClients)
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div>Loading...</div>

    return (
        <>
            <div className="overflow-x-auto">
                <Link href={'/admin/register'}>Register</Link>
                <table className="min-w-full text-left border">
                    <thead>
                        <tr>
                            <th className="p-2 border">Nombre</th>
                            <th className="p-2 border">Email</th>
                            <th className="p-2 border">Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.map((client: any) => (
                            <tr key={client.id}>
                                <td className="p-2 border">{client.full_name}</td>
                                <td className="p-2 border">{client.email}</td>
                                <td className="p-2 border">{client.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}