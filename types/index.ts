// ============================================================
// STATUS TYPES
// ============================================================

export type TimesheetStatus = 'COMPLETED' | 'INCOMPLETE' | 'MISSING'

export type WorkType =
  | 'Bug fixes'
  | 'Feature development'
  | 'Code review'
  | 'Meeting'
  | 'Documentation'

// ============================================================
// USER
// ============================================================

export interface User {
  id: string
  name: string
  email: string
  password: string
}

// ============================================================
// WEEK (shown in dashboard table)
// ============================================================

export interface Week {
  id: string
  weekNumber: number
  startDate: string   // "2024-01-01"
  endDate: string     // "2024-01-05"
  status: TimesheetStatus
}

// ============================================================
// ENTRY (task inside a week — shown in weekly detail view)
// ============================================================

export interface Entry {
  id: string
  weekId: string
  date: string        // "2024-01-21"
  project: string
  workType: WorkType
  description: string
  hours: number
}

// ============================================================
// API RESPONSE WRAPPER
// ============================================================

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

// ============================================================
// FORM DATA TYPES
// ============================================================

export interface EntryFormData {
  project: string
  workType: WorkType
  description: string
  hours: number
}

export interface LoginFormData {
  email: string
  password: string
  rememberMe?: boolean
}