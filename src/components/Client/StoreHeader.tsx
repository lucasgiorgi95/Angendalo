// components/client/StoreHeader.tsx

export default function StoreHeader() {
    return (
      <div className="text-center mb-4">
        <img
          src="/store-banner.jpg"
          alt="Banner"
          className="w-full h-32 object-cover rounded-lg"
        />
        <img
          src="/store-logo.png"
          alt="Logo"
          className="w-20 h-20 rounded-full mx-auto -mt-10 border-4 border-white shadow"
        />
        <h1 className="text-lg font-semibold mt-2">Peluquería Glam</h1>
        <p className="text-sm text-gray-500">Turnos disponibles hoy</p>
      </div>
    )
  }
  