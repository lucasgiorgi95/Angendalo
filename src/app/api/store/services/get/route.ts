import { cookies } from 'next/headers'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = createServerComponentClient({ cookies })

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  console.log('🔐 Usuario autenticado:', user)
  if (userError || !user) {
    console.log('❌ Error de usuario o no autenticado:', userError)
    return NextResponse.json({ message: 'No autorizado' }, { status: 401 })
  }

  const { data: storeData, error: storeError } = await supabase
    .from('stores')
    .select('id')
    .eq('user_id', user.id)
    .single()

  console.log('🏪 Tienda encontrada:', storeData)
  if (storeError || !storeData) {
    console.log('❌ Error al obtener tienda:', storeError)
    return NextResponse.json({ message: 'Tienda no encontrada' }, { status: 404 })
  }

  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('store_id', storeData.id)

  if (error) {
    console.log('❌ Error al obtener servicios:', error)
    return NextResponse.json({ message: 'Error al obtener servicios' }, { status: 500 })
  }

  console.log('✅ Servicios obtenidos:', data)
  return NextResponse.json(data)
}
