// lib/api.ts
export const updateStore = async (store_id: number, data: Partial<{ name: string, logo_url: string, banner_url: string }>) => {
    const res = await fetch('/api/store/update', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ store_id, ...data }),
    })
  
    const result = await res.json()
    if (!res.ok) throw new Error(result.error || 'Error actualizando tienda')
    return result.store
  }
  