// HeaderWithBanner.tsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu } from 'lucide-react'
import SideMenuDrawer from './SideMenuDrawer'
import BannerModal from './BannerModal'
import StoreNameModal from './StoreNameModal'

type Props = {
  initialStore?: {
    id: number
    name: string
    banner_url: string
  }
}

export default function HeaderWithBanner({ initialStore }: Props) {
  const [banner, setBanner] = useState(initialStore?.banner_url || '/default-banner.jpg')
  const [storeName, setStoreName] = useState(initialStore?.name || 'Mi Tienda')
  const [menuOpen, setMenuOpen] = useState(false)
  const [storeId] = useState(initialStore?.id || 1)
  const [showBannerModal, setShowBannerModal] = useState(false)
  const [showNameModal, setShowNameModal] = useState(false)

  
  const [nameChanged, setNameChanged] = useState(false)
  const [bannerChanged, setBannerChanged] = useState(false)

  const updateStore = async (updates: { name?: string; banner_url?: string }) => {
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
    <div className="relative h-40 sm:h-48 w-full overflow-hidden rounded-b-xl shadow-md">
      <Image
        src={banner}
        alt="Banner"
        fill
        unoptimized
        style={{ objectFit: 'cover' }}
        className="brightness-75"
      />

      <div
        onClick={() => {
          if (!nameChanged) setShowNameModal(true)
        }}
         className="absolute top-2 left-3 bg-white/80 px-3 py-1 rounded-md shadow-md text-sm text-black font-medium cursor-pointer"
      >
        {storeName}
      </div>

      <div className="absolute bg-white/80 px-2 rounded-md shadow-md text-sm text-black top-3 right-3 z-10">
        <button className="text-black" onClick={() => setMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      <button
        onClick={() => {
          if (!bannerChanged) setShowBannerModal(true)
        }}
        className={`absolute bottom-2 right-3 text-sm px-2 py-1 rounded-md shadow ${
          bannerChanged
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-white/70 text-gray-700 cursor-pointer'
        }`}
      >
        Cambiar banner
      </button>

      {menuOpen && (
        <SideMenuDrawer
          onClose={() => setMenuOpen(false)}
          initialStore={{
            id: storeId,
            name: storeName,
            banner_url: banner,
          }}
          onUpdateName={(name) => setStoreName(name)}
          onUpdateBanner={(url) => setBanner(url)}
        />
      )}

      {showBannerModal && (
        <BannerModal
          storeId={storeId}
          onClose={() => setShowBannerModal(false)}
          onBannerUpdated={async (url) => {
            await updateStore({ banner_url: url })
            setBanner(url)
            setBannerChanged(true)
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
            setNameChanged(true)
          }}
        />
      )}
    </div>
  )
}
