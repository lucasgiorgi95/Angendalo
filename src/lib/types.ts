// types.ts
export type Turn = {
    id: string
    clientName: string
    time: string
    service: string
    status: 'pendiente' | 'confirmado' | 'cancelado'
    phone?: string
    note?: string
  }
  