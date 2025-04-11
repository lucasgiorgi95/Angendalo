export async function getClients() {
    const res = await fetch('/api/client/get')
    if (!res.ok) throw new Error ('Error al obtener clientes')
    const data = await res.json()
    return data.clients
}