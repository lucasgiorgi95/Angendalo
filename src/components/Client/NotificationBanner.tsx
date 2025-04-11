// components/client/NotificationBanner.tsx

export default function NotificationBanner({ phone }: { phone: string }) {
    return (
      <div className="bg-green-50 text-green-700 text-sm p-3 rounded mb-4">
        Te enviaremos la confirmación al <strong>WhatsApp</strong>: {phone}
      </div>
    )
  }
  