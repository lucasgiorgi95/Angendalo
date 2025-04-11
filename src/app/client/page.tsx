'use client'

import { SetStateAction, useState } from 'react'
import StoreHeader from '@/components/Client/StoreHeader'
import AvailableSchedule from '@/components/Client/AvailableSchedule'
import BookingForm from '@/components/Client/BookingForm'
import NotificationBanner from '@/components/Client/NotificationBanner'
import ServiceSelector from '@/components/Client/ServiceSelector'
import DatePicker from '@/components/Client/DatePicker'
import TurnCard from '@/components/Client/TurnCard'
import TurnDetail from '@/components/Client/TurnDetail'
import NewTurnButton from '@/components/Client/NewTurnButton'

type Step = 'home' | 'service' | 'date' | 'time' | 'form'

export default function ClientPage() {
  const [step, setStep] = useState<Step>('home')
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [confirmedPhone, setConfirmedPhone] = useState<string | null>(null)
  const [selectedTurn, setSelectedTurn] = useState<any>(null)
  const [turns, setTurns] = useState<any[]>([])

  const services = ['Corte', 'Color', 'Peinado'] // podés cargarlo desde el backend

  const getTimesForServiceAndDate = () => {
    return ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30']
  }

  const handleBooking = (data: { name: string; phone: string; note?: string }) => {
    const newTurn = {
      id: Date.now(),
      name: data.name,
      phone: data.phone,
      note: data.note,
      time: selectedTime,
      date: selectedDate,
      service: selectedService,
    }

    setTurns((prev) => [...prev, newTurn])
    setConfirmedPhone(data.phone)
    setStep('home')
  }

  const cancelTurn = (id: number) => {
    setTurns((prev) => prev.filter((t) => t.id !== id))
    setSelectedTurn(null)
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-4 sm:px-6 max-w-md mx-auto">
      <StoreHeader />

      {confirmedPhone && <NotificationBanner phone={confirmedPhone} />}

      {step === 'home' && (
        <>
          {turns.length > 0 ? (
            <div className="space-y-4">
              {turns.map((turn) => (
                <TurnCard key={turn.id} turn={turn} onClick={() => setSelectedTurn(turn)} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 my-6">No tenés turnos aún</p>
          )}
          <NewTurnButton onClick={() => setStep('service')} />
        </>
      )}

      {step === 'service' && (
        <ServiceSelector
        services={services}
        selected={selectedService}
        onSelect={(service) => {
          setSelectedService(service)
          setStep('date')
        }}
      />
      
      )}

      {step === 'date' && (
        <DatePicker
          selectedDate={selectedDate}
          onSelect={(date: SetStateAction<Date | null>) => {
            setSelectedDate(date)
            setStep('time')
          }}
        />
      )}

      {step === 'time' && (
        <AvailableSchedule
          times={getTimesForServiceAndDate()}
          selected={selectedTime}
          onSelect={(time) => {
            setSelectedTime(time)
            setStep('form')
          }}
        />
      )}

      {step === 'form' && selectedTime && (
        <BookingForm
          selectedTime={selectedTime}
          selectedService={selectedService}
          onSubmit={handleBooking}
        />
      )}

      {selectedTurn && (
        <TurnDetail
          turn={selectedTurn}
          onClose={() => setSelectedTurn(null)}
          onCancel={(id: number) => cancelTurn(id)} onReschedule={function (): void {
            throw new Error('Function not implemented.')
          } }        />
      )}
    </main>
  )
}
