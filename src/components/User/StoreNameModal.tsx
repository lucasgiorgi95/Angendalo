'use client'

import { useState } from 'react'

type Props = {
  storeId: number
  currentName: string
  onClose: () => void
  onNameUpdated: (name: string) => void
}

export default function StoreNameModal({ storeId, currentName, onClose, onNameUpdated }: Props) {
  const [name, setName] = useState(currentName)
  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    if (!name.trim()) return
    setLoading(true)

    const res = await fetch('/api/store/update', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ store_id: storeId, name }),
    })

    const result = await res.json()
    if (!res.ok) {
      alert('Error actualizando nombre')
      return
    }

    onNameUpdated(name)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white p-4 rounded-xl w-full max-w-sm shadow-lg">
        <h2 className="text-lg font-semibold mb-4">Editar nombre de la tienda</h2>

        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="text-sm px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={loading || !name.trim()}
            className="text-sm px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  )
}
