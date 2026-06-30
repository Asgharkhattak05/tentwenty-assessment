import { cn, getStatusStyles } from '@/lib/utils'
import { TimesheetStatus } from '@/types'

interface BadgeProps {
  status: TimesheetStatus
}

export default function Badge({ status }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide uppercase',
        getStatusStyles(status)
      )}
    >
      {status}
    </span>
  )
}