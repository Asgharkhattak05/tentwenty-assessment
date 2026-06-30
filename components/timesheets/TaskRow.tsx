'use client'

import { useState, useRef, useEffect } from 'react'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { Entry } from '@/types'
import { cn } from '@/lib/utils'

interface TaskRowProps {
  entry: Entry
  onEdit: (entry: Entry) => void
  onDelete: (entryId: string) => void
}

export default function TaskRow({ entry, onEdit, onDelete }: TaskRowProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // ── Close menu on outside click ────────────────────────────
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  return (
    <div className="
      flex items-center justify-between
      px-3 sm:px-4 py-1
      bg-white border border-gray-200
      rounded-lg
      hover:bg-gray-50/60
      transition-colors
      gap-2
    ">

      {/* Left — description */}
      <p className="text-sm text-gray-700 flex-1 truncate">
        {entry.description}
      </p>

      {/* Right — hours + project tag + 3-dot menu */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">

        {/* Hours */}
        <span className="text-sm text-gray-500 whitespace-nowrap">
          {entry.hours} hrs
        </span>

        {/* Project tag */}
        <span className="
          hidden sm:inline-flex
          px-2.5 py-1
          bg-gray-100 text-gray-600
          text-xs font-medium rounded-md
          whitespace-nowrap
        ">
          {entry.project}
        </span>

        {/* 3-dot menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((p) => !p)}
            className={cn(
              'p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer',
              menuOpen && 'bg-gray-100 text-gray-600'
            )}
          >
            <MoreHorizontal size={16} />
          </button>

          {/* Dropdown */}
          {menuOpen && (
            <div className="
              absolute right-0 top-full mt-1
              w-32 bg-white
              border border-gray-200
              rounded-lg shadow-lg z-30
              overflow-hidden
            ">
              <button
                onClick={() => { onEdit(entry); setMenuOpen(false) }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <Pencil size={13} />
                Edit
              </button>
              <button
                onClick={() => { onDelete(entry.id); setMenuOpen(false) }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <Trash2 size={13} />
                Delete
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}