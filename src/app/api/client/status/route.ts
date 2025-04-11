// app/api/admin/stats/route.ts
import { NextResponse } from 'next/server'
import  supabaseAdmin  from '@/lib/supabaseAdmin'

export async function GET() {
  try {
    const { data: clients, error } = await supabaseAdmin.from('clients').select('*')

    if (error) throw error

    const activeClients = clients.filter((c) => c.status === 'active').length
    const plansInUse = new Set(clients.map((c) => c.plan_id).filter(Boolean)).size
    const lastLogin = clients.sort((a, b) =>
      (b.last_login || '') > (a.last_login || '') ? 1 : -1
    )[0]?.last_login || null

    return NextResponse.json({
      activeClients,
      plansInUse,
      lastLogin,
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
