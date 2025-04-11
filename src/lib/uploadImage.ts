import { supabase } from '@/lib/supabase'

export const uploadImage = async (
  file: File,
  path: string
): Promise<string | null> => {
  try {
    const { data, error } = await supabase.storage
      .from('store-assets')
      .upload(path, file, {
        cacheControl: '3600',
        upsert: true,
      })

    if (error || !data) {
      console.error('Error subiendo imagen:', error || 'No se recibió data')
      return null
    }

    const { data: publicUrlData } = supabase
      .storage
      .from('store-assets')
      .getPublicUrl(data.path)

    return publicUrlData?.publicUrl ?? null
  } catch (err) {
    console.error('Error inesperado al subir imagen:', err)
    return null
  }
}
