// components/Client/NewTurnButton.tsx

'use client'

import { Plus } from 'lucide-react'

type Props = {
  onClick: () => void
}

export default function NewTurnButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <Plus size={28} />
    </button>
  )
}
