// app/api/store/[user_id]/route.ts
import { cookies } from 'next/headers'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { Database } from '@/lib/database.types'
import { NextRequest } from 'next/server'

export async function GET(req: NextRequest, context: { params: { user_id: string } }) {
  const supabase = createServerComponentClient<Database>({ cookies })

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 })
  }

  if (user.id !== context.params.user_id) {
    return new Response(JSON.stringify({ error: 'Acceso denegado' }), { status: 403 })
  }

  const { data, error: storeError } = await supabase
    .from('stores')
    .select('*')
    .eq('user_id', user.id)
    .single()

  if (storeError) {
    return new Response(JSON.stringify({ error: storeError.message }), { status: 500 })
  }

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}
