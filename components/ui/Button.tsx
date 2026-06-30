import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger'
  isLoading?: boolean
}

export default function Button({
  variant = 'primary',
  isLoading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-[#1A56DB] hover:bg-blue-700 text-white',
    ghost: 'bg-white border border-gray-200 hover:bg-gray-50 text-gray-700',
    danger: 'bg-transparent hover:bg-red-50 text-red-500',
  }

  return (
    <button
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
        variants[variant],
        className
      )}
      {...props}
    >
      {isLoading ? 'Loading...' : children}
    </button>
  )
}