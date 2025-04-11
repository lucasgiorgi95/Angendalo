export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
      <main className="min-h-screen bg-gray-50 text-gray-800 p-4 max-w-md mx-auto">
        {children}
      </main>
    )
  }
  