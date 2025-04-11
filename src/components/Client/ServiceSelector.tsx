'use client'

interface ServiceSelectorProps {
  services: string[]
  selected: string | null;
  onSelect: (service: string) => void
}

export default function ServiceSelector({ services, selected, onSelect }: ServiceSelectorProps) {
  return (
    <div className="space-y-2">
      <h2 className="text-sm font-medium text-gray-700">Seleccioná un servicio</h2>
      <div className="grid grid-cols-2 gap-2">
        {services.map((service) => (
          <button
            key={service}
            onClick={() => onSelect(service)}
            className={`text-sm py-2 px-3 rounded-lg border ${
              selected === service
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            {service}
          </button>
        ))}
      </div>
    </div>
  )
}
