import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { TimesheetStatus } from '@/types'

// ============================================================
// cn() — combine tailwind classes safely
// Usage: cn('px-4', isActive && 'bg-blue-500')
// ============================================================

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ============================================================
// formatDateRange() — "2024-01-01" + "2024-01-05" → "1 - 5 January, 2024"
// Used in timesheet table rows
// ============================================================

export function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate)
  const end = new Date(endDate)

  const startDay = start.getDate()
  const endDay = end.getDate()
  const month = end.toLocaleString('en-US', { month: 'long' })
  const year = end.getFullYear()

  return `${startDay} - ${endDay} ${month}, ${year}`
}

// ============================================================
// formatSingleDate() — "2024-01-21" → "Jan 21"
// Used in weekly detail view day headings
// ============================================================

export function formatSingleDate(date: string): string {
  const d = new Date(date)
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric' })
}

// ============================================================
// getStatusStyles() — returns tailwind classes per status
// Used in Badge component
// ============================================================

export function getStatusStyles(status: TimesheetStatus): string {
  switch (status) {
    case 'COMPLETED':
      return 'bg-[#DEF7EC] text-[#125E42]'
    case 'INCOMPLETE':
      return 'bg-[#FDF6B2] text-[#7C6C1F]'
    case 'MISSING':
      return 'bg-[#FCE8F3] text-[#9B2F56]'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

// ============================================================
// getActionLabel() — returns action text per status
// Used in timesheet table Actions column
// ============================================================

export function getActionLabel(status: TimesheetStatus): string {
  switch (status) {
    case 'COMPLETED':
      return 'View'
    case 'INCOMPLETE':
      return 'Update'
    case 'MISSING':
      return 'Create'
    default:
      return 'View'
  }
}