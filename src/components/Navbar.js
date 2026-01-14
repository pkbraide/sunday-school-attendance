'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname() // current page

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Attendance', href: '/attendance' },
    { name: 'History', href: '/history' },
  ]

  return (
    <nav className="bg-blue-500 text-white p-4">
      <ul className="flex space-x-4 justify-center sm:justify-start">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className={`font-semibold hover:underline ${
                pathname === link.href ? 'underline' : ''
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
