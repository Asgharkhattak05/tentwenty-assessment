'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Plus } from 'lucide-react'
import Spinner from '@/components/ui/Spinner'
import Button from '@/components/ui/Button'
import ConfirmationModal from '@/components/ui/ConfirmationModal'
import TaskRow from '@/components/timesheets/TaskRow'
import EntryModal from '@/components/timesheets/EntryModal'
import { Week, Entry } from '@/types'
import { formatDateRange, formatSingleDate } from '@/lib/utils'
import toast from 'react-hot-toast'

interface WeeklyViewProps {
  weekId: string
}

export default function WeeklyView({ weekId }: WeeklyViewProps) {
  const router = useRouter()

  // ── State ──────────────────────────────────────────────────
  const [week, setWeek] = useState<Week | null>(null)
  const [entries, setEntries] = useState<Entry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<Entry | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [deleteEntryId, setDeleteEntryId] = useState<string | null>(null)

  // ── Fetch week + entries ───────────────────────────────────
  const fetchData = useCallback(async () => {
    setIsLoading(true)
    try {
      const [weekRes, entriesRes] = await Promise.all([
        fetch(`/api/timesheets/${weekId}`),
        fetch(`/api/timesheets/${weekId}/entries`),
      ])

      const weekJson = await weekRes.json()
      const entriesJson = await entriesRes.json()

      if (weekJson.success) setWeek(weekJson.data)
      if (entriesJson.success) setEntries(entriesJson.data)
    } catch (err) {
      console.error('Failed to fetch week data:', err)
      toast.error('Failed to load timesheet data')
    } finally {
      setIsLoading(false)
    }
  }, [weekId])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // ── Computed values ────────────────────────────────────────
  const totalHours = entries.reduce((sum, e) => sum + e.hours, 0)
  const maxHours = 40
  const progressPercent = Math.min((totalHours / maxHours) * 100, 100)

  // Group entries by date
  const entriesByDate = entries.reduce<Record<string, Entry[]>>((acc, entry) => {
    if (!acc[entry.date]) acc[entry.date] = []
    acc[entry.date].push(entry)
    return acc
  }, {})

  // Generate all days in the week
  const getDaysInWeek = (): string[] => {
    if (!week) return []
    const days: string[] = []
    const start = new Date(week.startDate)
    const end = new Date(week.endDate)
    const current = new Date(start)
    while (current <= end) {
      days.push(current.toISOString().split('T')[0])
      current.setDate(current.getDate() + 1)
    }
    return days
  }

  // ── Handlers ───────────────────────────────────────────────
  const handleAddTask = (date: string) => {
    setSelectedDate(date)
    setEditingEntry(null)
    setModalOpen(true)
  }

  const handleEditTask = (entry: Entry) => {
    setEditingEntry(entry)
    setSelectedDate(entry.date)
    setModalOpen(true)
  }

  const handleDeleteTask = (entryId: string) => {
    setDeleteEntryId(entryId)
    setDeleteConfirmOpen(true)
  }

  const confirmDeleteTask = async () => {
    if (!deleteEntryId) return

    try {
      const res = await fetch(
        `/api/timesheets/${weekId}/entries/${deleteEntryId}`,
        { method: 'DELETE' }
      )
      const json = await res.json()
      if (json.success) {
        setEntries((prev) => prev.filter((e) => e.id !== deleteEntryId))
        toast.success('Entry deleted')
      } else {
        toast.error(json.message || 'Failed to delete entry')
      }
    } catch {
      toast.error('Failed to delete entry')
    } finally {
      setDeleteConfirmOpen(false)
      setDeleteEntryId(null)
    }
  }

  const cancelDeleteTask = () => {
    setDeleteConfirmOpen(false)
    setDeleteEntryId(null)
  }

  const handleModalSuccess = (entry: Entry, isEdit: boolean) => {
    if (isEdit) {
      setEntries((prev) => prev.map((e) => (e.id === entry.id ? entry : e)))
    } else {
      setEntries((prev) => [...prev, entry])
    }
    setModalOpen(false)
  }

  // ─────────────────────────────────────────────────────────────
  // Loading
  // ─────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-32">
        <Spinner className="w-8 h-8" />
      </div>
    )
  }

  if (!week) {
    return (
      <div className="text-center py-32 text-gray-400 text-sm">
        Week not found.
      </div>
    )
  }

  const days = getDaysInWeek()

  // ─────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────
  return (
    <>
      <div className="mb-4">
        <button
          onClick={() => router.push('/timesheets')}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
        >
          <ArrowLeft size={15} />
          Back to Timesheets
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

        {/* ── Header ───────────────────────────────────────── */}
        <div className="px-4 sm:px-6 pt-6 pb-4 border-b border-gray-200">

          {/* Title + progress */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="inline-flex items-center gap-3 whitespace-nowrap">
              <p className="text-sm text-gray-400">
                {formatDateRange(week.startDate, week.endDate)}
              </p>
              <h1 className="text-xl sm:text-xl font-bold text-gray-900">
                This week&apos;s timesheet
              </h1>
            </div>

            {/* Hours progress */}
            <div className="sm:text-right min-w-[160px]">
              <div className="flex items-center justify-between sm:justify-end gap-2 mb-1.5">
                <span className="text-sm font-semibold text-gray-700">
                  {totalHours}/{maxHours} hrs
                </span>
                <span className="text-xs text-gray-400">
                  {Math.round(progressPercent)}%
                </span>
              </div>
              {/* Progress bar */}
              <div className="w-full sm:w-40 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-400 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Day sections ─────────────────────────────────── */}
        <div className="">
          {days.map((date) => {
            const dayEntries = entriesByDate[date] ?? []
            return (
              <div key={date} className="px-4 flex gap-16 sm:px-6 py-4">

                {/* Day label */}
                <p className="text-sm font-semibold text-gray-700 mb-3 whitespace-nowrap">
                  {formatSingleDate(date)}
                </p>

                {/* Task rows */}
                <div className="flex w-full flex-col gap-2">
                  {dayEntries.map((entry) => (
                    <TaskRow
                      key={entry.id}
                      entry={entry}
                      onEdit={handleEditTask}
                      onDelete={handleDeleteTask}
                    />
                  ))}

                  {/* Add new task button */}
                  <button
                    onClick={() => handleAddTask(date)}
                    className="
                      flex items-center justify-center gap-2
                      w-full py-2 mt-1
                      border border-dashed border-blue-300
                      rounded-lg text-sm text-gray-500
                      hover:bg-blue-50 hover:border-blue-400
                      transition-colors cursor-pointer
                    "
                  >
                    <Plus size={15} />
                    Add new task
                  </button>
                </div>

              </div>
            )
          })}
        </div>

      </div>

      {/* ── Entry Modal ──────────────────────────────────────── */}
      <EntryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        weekId={weekId}
        date={selectedDate}
        editingEntry={editingEntry}
        onSuccess={handleModalSuccess}
      />

      <ConfirmationModal
        isOpen={deleteConfirmOpen}
        title="Confirm delete"
        message="Are you sure you want to delete this entry? This action cannot be undone."
        confirmText="Delete entry"
        cancelText="Cancel"
        onConfirm={confirmDeleteTask}
        onCancel={cancelDeleteTask}
      />
    </>
  )
}