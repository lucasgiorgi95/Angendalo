'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const links = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/clients', label: 'Clientes' },
  { href: '/admin/plans', label: 'Planes' },
  { href: '/admin/notifications', label: 'Notificaciones' },
  { href: '/admin/exports', label: 'Exportar CSV' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white shadow-md p-4 space-y-4">
      <h2 className="text-xl font-bold text-gray-700">Admin Panel</h2>
      <nav className="flex flex-col space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'px-3 py-2 rounded hover:bg-gray-100 text-gray-700',
              pathname === link.href && 'bg-gray-200 font-medium'
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}