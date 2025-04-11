import supabaseAdmin  from '@/lib/supabaseAdmin';

import { NextResponse } from 'next/server'


export async function PATCH(req: Request) {
  try {
    const body = await req.json()
    const { store_id, name, logo_url, banner_url } = body

    if (!store_id) {
      return NextResponse.json({ error: 'store_id es requerido' }, { status: 400 })
    }

    const updates: any = {}
    if (name !== undefined) updates.name = name
    if (logo_url !== undefined) updates.logo_url = logo_url
    if (banner_url !== undefined) updates.banner_url = banner_url

    const { data, error } = await supabaseAdmin
      .from('stores')
      .update(updates)
      .eq('id', store_id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ store: data }, { status: 200 })
  } catch (err: any) {
    console.error('Error actualizando store:', err.message)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
