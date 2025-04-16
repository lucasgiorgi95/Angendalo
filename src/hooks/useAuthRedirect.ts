'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function useAuthRedirect(redirectTo: string = '/login') {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        router.push(redirectTo)
      } else {
        setLoading(false)
      }
    }

    checkSession()
  }, [router, redirectTo])

  return { loading }
}
