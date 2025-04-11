import { supabase } from './supabase'

export const fetchStoreById = async (storeId: number) => {
  const { data, error } = await supabase
    .from('stores')
    .select('name, logo_url, banner_url')
    .eq('id', storeId)
    .single()

  if (error) throw new Error(error.message)
  return data
}