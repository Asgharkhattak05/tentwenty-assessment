import { cn } from '@/lib/utils'

interface SpinnerProps {
  className?: string
}

export default function Spinner({ className }: SpinnerProps) {
  return (
    <div
      className={cn(
        'w-5 h-5 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin',
        className
      )}
    />
  )
}