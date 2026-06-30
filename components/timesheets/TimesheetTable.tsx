'use client'

import { useState, useEffect, useCallback } from 'react'
import { ArrowDown, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import Spinner from '@/components/ui/Spinner'
import TimesheetRow from '@/components/timesheets/TimesheetRow'
import { Week } from '@/types'
import { cn } from '@/lib/utils'

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────
interface TimesheetData {
  weeks: Week[]
  total: number
  totalPages: number
  currentPage: number
}

const DATE_RANGE_OPTIONS: { label: string; value: string }[] = [
  { label: 'Date Range', value: 'ALL' },
  { label: 'Last 7 days', value: 'LAST_7_DAYS' },
  { label: 'Last 30 days', value: 'LAST_30_DAYS' },
  { label: 'This month', value: 'THIS_MONTH' },
  { label: 'Last month', value: 'LAST_MONTH' },
]

const STATUS_OPTIONS: { label: string; value: string }[] = [
  { label: 'All Status', value: 'ALL' },
  { label: 'Completed', value: 'COMPLETED' },
  { label: 'Incomplete', value: 'INCOMPLETE' },
  { label: 'Missing', value: 'MISSING' },
]

const PER_PAGE_OPTIONS = [5, 10, 20]

// ─────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────
export default function TimesheetTable() {

  // ── State ──────────────────────────────────────────────────
  const [data, setData] = useState<TimesheetData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [dateRange, setDateRange] = useState('ALL')
  const [status, setStatus] = useState('ALL')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(5)
  const [dateRangeOpen, setDateRangeOpen] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)
  const [perPageOpen, setPerPageOpen] = useState(false)

  // ── Fetch ──────────────────────────────────────────────────
  const fetchTimesheets = useCallback(async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams({
        status,
        range: dateRange,
        page: String(page),
        limit: String(limit),
      })
      const res = await fetch(`/api/timesheets?${params}`)
      const json = await res.json()
      if (json.success) setData(json.data)
    } catch (err) {
      console.error('Failed to fetch timesheets:', err)
    } finally {
      setIsLoading(false)
    }
  }, [status, dateRange, page, limit])

  useEffect(() => {
    fetchTimesheets()
  }, [fetchTimesheets])

  // Reset to page 1 when filter or limit changes
  useEffect(() => {
    setPage(1)
  }, [status, dateRange, limit])

  // ── Handlers ───────────────────────────────────────────────
  const handlePageClick = (p: number) => {
    if (p < 1 || p > (data?.totalPages ?? 1)) return
    setPage(p)
  }

  // ── Pagination pages array ─────────────────────────────────
  const getPaginationPages = (
    current: number,
    total: number
  ): (number | '...')[] => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
    if (current <= 3) return [1, 2, 3, 4, '...', total]
    if (current >= total - 2)
      return [1, '...', total - 3, total - 2, total - 1, total]
    return [1, '...', current - 1, current, current + 1, '...', total]
  }

  // ─────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.06)] overflow-hidden">

      {/* ── Header ─────────────────────────────────────────── */}
      <div className="px-4 sm:px-6 pt-5 pb-4">
        <h1 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-4">
          Your Timesheets
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">

          {/* Date range filter dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setDateRangeOpen((p) => !p)
                setStatusOpen(false)
                setPerPageOpen(false)
              }}
              className="flex items-center justify-between gap-2 min-w-[150px] px-3 py-2 text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <span className="text-gray-600">
                {DATE_RANGE_OPTIONS.find((opt) => opt.value === dateRange)?.label}
              </span>
              <ChevronDown
                size={14}
                className={cn('transition-transform duration-200 shrink-0', dateRangeOpen && 'rotate-180')}
              />
            </button>

            {dateRangeOpen && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
                {DATE_RANGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => { setDateRange(opt.value); setDateRangeOpen(false) }}
                    className={cn(
                      'w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors cursor-pointer',
                      dateRange === opt.value ? 'text-blue-600 font-medium' : 'text-gray-700'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Status filter dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setStatusOpen((p) => !p)
                setDateRangeOpen(false)
                setPerPageOpen(false)
              }}
              className="flex items-center justify-between gap-2 min-w-[150px] px-3 py-2 text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <span className="text-gray-600">
                {STATUS_OPTIONS.find((s) => s.value === status)?.label}
              </span>
              <ChevronDown
                size={14}
                className={cn('transition-transform duration-200 shrink-0', statusOpen && 'rotate-180')}
              />
            </button>

            {statusOpen && (
              <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => { setStatus(opt.value); setStatusOpen(false) }}
                    className={cn(
                      'w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors cursor-pointer',
                      status === opt.value ? 'text-blue-600 font-medium' : 'text-gray-700'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* ── Table ──────────────────────────────────────────── */}
    {/* ── Table — separate visual block ─────────────────── */}
<div className="mx-4 sm:mx-6 mb-0 rounded-lg border border-gray-200 overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead>
        <tr className="border-b border-gray-200 bg-[#F9FAFB]">
          {['Week #', 'Date', 'Status', 'Actions'].map((col) => (
            <th
              key={col}
              className={cn(
                'px-4 sm:px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap',
                col === 'Actions' ? 'text-right' : 'text-left'
              )}
            >
              <span className={cn(
                'inline-flex items-center gap-5 whitespace-nowrap',
                col === 'Actions' && 'justify-end'
              )}>
                {col}
                {col !== 'Actions' && (
                  <ArrowDown size={12} className="min-w-[16px] shrink-0 text-gray-400" />
                )}
              </span>
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {isLoading ? (
          <tr>
            <td colSpan={4} className="py-16 text-center">
              <div className="flex justify-center">
                <Spinner />
              </div>
            </td>
          </tr>
        ) : data?.weeks.length === 0 ? (
          <tr>
            <td colSpan={4} className="py-16 text-center text-sm text-gray-400">
              No timesheets found.
            </td>
          </tr>
        ) : (
          data?.weeks.map((week) => (
            <TimesheetRow key={week.id} week={week} />
          ))
        )}
      </tbody>
    </table>
  </div>
</div>
      {/* ── Footer — per page + pagination ─────────────────── */}
      {!isLoading && data && data.total > 0 && (
        <div className="px-4 sm:px-6 py-4  flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Per page dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setPerPageOpen((p) => !p)
                setStatusOpen(false)
                setDateRangeOpen(false)
              }}
              className="flex items-center justify-between gap-2 min-w-[130px] px-4 h-10 text-sm border border-gray-200 rounded-lg bg-[#F9FAFB] hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <span>{limit} per page</span>
              <ChevronDown
                size={15}
                className={cn('transition-transform duration-200 shrink-0', perPageOpen && 'rotate-180')}
              />
            </button>

            {perPageOpen && (
              <div className="absolute bottom-full left-0 mb-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
                {PER_PAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setLimit(opt); setPerPageOpen(false) }}
                    className={cn(
                      'w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors cursor-pointer',
                      limit === opt ? 'text-blue-600 font-medium' : 'text-gray-700'
                    )}
                  >
                    {opt} per page
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="inline-flex items-center overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm divide-x divide-gray-200">

            {/* Previous */}
            <button
              onClick={() => handlePageClick(page - 1)}
              disabled={page === 1}
              className="inline-flex items-center gap-2 px-4 h-10 text-sm font-medium transition-colors cursor-pointer text-gray-600 hover:bg-gray-50 disabled:text-gray-300 disabled:cursor-not-allowed disabled:bg-white"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            {/* Page numbers */}
            {getPaginationPages(page, data.totalPages).map((p, i) =>
              p === '...' ? (
                <span
                  key={`dots-${i}`}
                  className="inline-flex items-center justify-center min-w-[2.5rem] h-10 px-3 text-sm text-gray-400 select-none bg-white"
                >
                  ···
                </span>
              ) : (
                <button
                  key={p}
                  onClick={() => handlePageClick(p as number)}
                  className={cn(
                    'inline-flex items-center justify-center min-w-[2.5rem] h-10 px-3 text-sm font-medium transition-colors cursor-pointer',
                    page === p
                      ? 'bg-slate-50 text-blue-600 font-semibold'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  )}
                >
                  {p}
                </button>
              )
            )}

            {/* Next */}
            <button
              onClick={() => handlePageClick(page + 1)}
              disabled={page === data.totalPages}
              className="inline-flex items-center gap-2 px-4 h-10 text-sm font-medium transition-colors cursor-pointer text-gray-600 hover:bg-gray-50 disabled:text-gray-300 disabled:cursor-not-allowed disabled:bg-white"
            >
              Next
              <ChevronRight size={16} />
            </button>

          </div>
        </div>
      )}
    </div>
  )
}