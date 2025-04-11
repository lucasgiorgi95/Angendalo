'use client'

import { useEffect, useState } from "react"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { LogoutButton } from "./LogoutButton"
import CreateClientForm from "./Admin/CreateClientForm"

export function DashboardContent() {
  const [user, setUser] = useState<any>(null)
  const supabase = createClientComponentClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user)
    }
    getUser()
  }, [])

  return (
    <>
    <p>Hola, {user?.email || "cargando..."}</p>
    <LogoutButton />
    <CreateClientForm/>
    </>
  )
}
