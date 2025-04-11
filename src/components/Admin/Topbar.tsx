// components/admin/Topbar.tsx
'use client'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function Topbar() {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <header className="flex items-center justify-between bg-white shadow p-4">
      <h1 className="text-lg font-semibold text-gray-700">Panel de Control</h1>
      <button onClick={handleLogout} className="text-sm bg-red-100 text-red-600 px-3 py-1 rounded">
        Cerrar sesión
      </button>
    </header>
  )
}
