'use client'

import { useState } from 'react'
import Image from 'next/image'
import { uploadImage } from '@/lib/uploadImage'

type Props = {
  storeId: number
  onClose: () => void
  onBannerUpdated: (url: string) => void
}

export default function BannerModal({ storeId, onClose, onBannerUpdated }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (!selected) return
    setFile(selected)
    setPreview(URL.createObjectURL(selected))
  }

  const handleSave = async () => {
    if (!file) return
    setLoading(true)
    const path = `stores/${storeId}/banner-${Date.now()}`
    const url = await uploadImage(file, path)
    if (!url) {
      alert('Error al subir imagen')
      return
    }

    const res = await fetch('/api/store/update', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ store_id: storeId, banner_url: url }),
    })

    const result = await res.json()
    if (!res.ok) {
      alert('Error actualizando tienda')
      return
    }

    onBannerUpdated(url)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white p-4 rounded-xl w-full max-w-md shadow-lg relative">
        <h2 className="text-lg font-semibold mb-4">Cambiar Banner</h2>

        <div className="mb-4">
          <label
            htmlFor="fileInput"
            className="cursor-pointer inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
          >
            Seleccionar imagen
          </label>
          <input
            id="fileInput"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {preview && (
          <div className="mt-4 relative w-full h-48 rounded overflow-hidden shadow">
            <Image src={preview} alt="Vista previa" fill className="object-cover" />
          </div>
        )}

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="text-sm px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={!file || loading}
            className="text-sm px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  )
}
