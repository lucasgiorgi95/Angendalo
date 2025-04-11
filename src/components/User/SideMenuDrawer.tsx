// SideMenuDrawer.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import {
  X,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Type,
  Clock,
  CalendarDays,
  LogOut,
  Settings,
} from 'lucide-react'
import BannerModal from './BannerModal'
import StoreNameModal from './StoreNameModal'

interface SideMenuDrawerProps {
  onClose: () => void
  initialStore?: {
    id: number
    name: string
    banner_url: string
  }
  onUpdateName?: (name: string) => void
  onUpdateBanner?: (url: string) => void
}

export default function SideMenuDrawer({
  onClose,
  initialStore,
  onUpdateName,
  onUpdateBanner,
}: SideMenuDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const [showStoreConfig, setShowStoreConfig] = useState(false)
  const [storeId] = useState(initialStore?.id || 1)
  const [banner, setBanner] = useState(initialStore?.banner_url || '/default-banner.jpg')
  const [storeName, setStoreName] = useState(initialStore?.name || 'Mi Tienda')
  const [showBannerModal, setShowBannerModal] = useState(false)
  const [showNameModal, setShowNameModal] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [onClose])

  const updateStore = async (updates: { name?: string }) => {
    try {
      const res = await fetch('/api/store/update', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ store_id: storeId, ...updates }),
      })

      const result = await res.json()
      if (!res.ok) throw new Error(result.error)
    } catch (err) {
      console.error('Error actualizando tienda:', err)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm">
      <div
        ref={drawerRef}
        className="fixed top-0 left-0 w-full max-h-[80%] bg-white p-4 shadow-md rounded-b-xl animate-slide-down"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Menú</h2>
          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-3">
          <button
            onClick={() => setShowStoreConfig((prev) => !prev)}
            className="flex items-center justify-between text-sm text-gray-800 font-medium px-2 py-1 rounded hover:bg-gray-100 transition"
          >
            <span className="flex items-center gap-2">
              <Settings size={18} />
              Configurar tienda
            </span>
            {showStoreConfig ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {showStoreConfig && (
            <div className="ml-6 flex flex-col gap-2 mt-1 bg-black/15 rounded-md p-2">
              <button
                onClick={() => setShowBannerModal(true)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:border-b hover:border-gray-500 px-2 py-1 transition"
              >
                <ImageIcon size={16} />
                Cambiar banner
              </button>

              <button
                onClick={() => setShowNameModal(true)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:border-b hover:border-gray-500 px-2 py-1 transition"
              >
                <Type size={16} />
                Cambiar nombre de la tienda
              </button>
              <button className="flex items-center gap-2 text-sm text-gray-500 hover:border-b hover:border-gray-500 px-2 py-1 transition">
                <Clock size={16} />
                Agregar horario de trabajo
              </button>
              <button className="flex items-center gap-2 text-sm text-gray-500 hover:border-b hover:border-gray-500 px-2 py-1 transition">
                <CalendarDays size={16} />
                Agregar días de trabajo
              </button>
            </div>
          )}

          <button className="flex items-center gap-2 text-sm text-gray-700 rounded hover:bg-gray-100 px-2 py-1 mt-4 transition">
            <LogOut size={18} />
            Cerrar sesión
          </button>
        </nav>

        {showBannerModal && (
          <BannerModal
            storeId={storeId}
            onClose={() => setShowBannerModal(false)}
            onBannerUpdated={(url) => {
              setBanner(url)
              onUpdateBanner?.(url)
            }}
          />
        )}

        {showNameModal && (
          <StoreNameModal
            currentName={storeName}
            storeId={storeId}
            onClose={() => setShowNameModal(false)}
            onNameUpdated={async (name) => {
              await updateStore({ name })
              setStoreName(name)
              onUpdateName?.(name)
            }}
          />
        )}
      </div>
    </div>
  )
}
