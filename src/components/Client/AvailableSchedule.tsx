// components/client/AvailableSchedule.tsx

type TimeSlotProps = {
    times: string[]
    selected: string | null
    onSelect: (time: string) => void
  }
  
  export default function AvailableSchedule({ times, selected, onSelect }: TimeSlotProps) {
    return (
      <div className="mb-4">
        <h2 className="text-sm font-medium text-gray-700 mb-2">Horarios disponibles</h2>
        <div className="flex flex-wrap gap-2">
          {times.map((time) => (
            <button
              key={time}
              onClick={() => onSelect(time)}
              className={`px-3 py-1 rounded-full text-sm border ${
                selected === time
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    )
  }
  