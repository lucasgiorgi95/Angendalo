'use client'

import React from 'react'

import UserHome from '@/components/User/UserHome'
import useAuthRedirect from '@/hooks/useAuthRedirect'

export default function ClientHome() {
  const { loading } = useAuthRedirect()
  if (loading) return <p>Cargando...</p>
  return (
    <div >
      <UserHome  />
    </div>
  )
}
