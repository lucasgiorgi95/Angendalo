'use client'

import { useState } from 'react'

interface RatingFormProps {
  onSubmit: (rating: number, comment: string) => void
}

export default function RatingForm({ onSubmit }: RatingFormProps) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(rating, comment)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow space-y-3">
      <h2 className="text-lg font-bold">¿Cómo fue tu experiencia?</h2>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            onClick={() => setRating(star)}
            className={`text-2xl ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
          >
            ★
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Dejanos un comentario"
        className="w-full p-2 rounded border text-sm"
        rows={3}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white w-full py-2 rounded-lg text-sm"
      >
        Enviar opinión
      </button>
    </form>
  )
}
