'use client'

import { useRouter } from 'next/navigation'
import Badge from '@/components/ui/Badge'
import { Week, TimesheetStatus } from '@/types'
import { formatDateRange, getActionLabel } from '@/lib/utils'

interface TimesheetRowProps {
  week: Week
}

export default function TimesheetRow({ week }: TimesheetRowProps) {
  const router = useRouter()

  return (
    <tr className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50/40 transition-colors">

      {/* Week # — gray background left column */}
      <td className="py-3 pl-4 sm:pl-6 pr-4 text-sm font-medium text-gray-900 w-20 bg-[#F9FAFB] ">
        {week.weekNumber}
      </td>

      {/* Date */}
      <td className="px-4 sm:px-6 py-3 text-sm text-gray-500">
        {formatDateRange(week.startDate, week.endDate)}
      </td>

      {/* Status */}
      <td className="px-4 sm:px-6 py-3">
        <Badge status={week.status as TimesheetStatus} />
      </td>

      {/* Action */}
      <td className="px-4 sm:px-6 py-3 text-right">
        <button
          onClick={() => router.push(`/timesheets/${week.id}`)}
          className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition-colors cursor-pointer"
        >
          {getActionLabel(week.status as TimesheetStatus)}
        </button>
      </td>

    </tr>
  )
}