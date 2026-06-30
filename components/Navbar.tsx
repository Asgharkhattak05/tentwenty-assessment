'use client'

import { signOut, useSession } from 'next-auth/react'
import { ChevronDown, LogOut } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function Navbar() {
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // --------------------------------------------------------
  // Close dropdown when clicking outside
  // --------------------------------------------------------
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">

        {/* Left — logo + page title */}
        <div className="flex items-center gap-6">
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            ticktock
          </span>
          <span className="text-sm text-gray-500 font-medium">
            Timesheets
          </span>
        </div>

        {/* Right — user dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
          >
            {session?.user?.name ?? 'John Doe'}
            <ChevronDown size={16} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown menu */}
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
              <button
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut size={15} />
                Sign out
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  )
}