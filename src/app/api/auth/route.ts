
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs'
import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const supabase = createServerSupabaseClient({ req, res })
  const { data: { user }, error } = await supabase.auth.getUser()

  if (!user || error) {
    return res.status(401).json({ error: 'No autorizado' })
  }

  return res.status(200).json({ message: 'Acceso permitido', user })
}
