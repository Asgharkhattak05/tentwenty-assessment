'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Minus, Plus, Info } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { Entry, WorkType } from '@/types'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'
import { useState } from 'react'

// ─────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────
const PROJECTS = [
  'TenTwenty Website',
  'Client Portal',
  'Mobile App',
  'Internal Dashboard',
]

const WORK_TYPES: WorkType[] = [
  'Bug fixes',
  'Feature development',
  'Code review',
  'Meeting',
  'Documentation',
]

// ─────────────────────────────────────────────────────────────
// Zod schema
// ─────────────────────────────────────────────────────────────
// Replace the existing entrySchema with this
const entrySchema = z.object({
    project: z.string().min(1, 'Please select a project'),
    workType: z.enum([
      'Bug fixes',
      'Feature development',
      'Code review',
      'Meeting',
      'Documentation',
    ] as const),
    description: z
      .string()
      .min(1, 'Task description is required')
      .max(300, 'Max 300 characters'),
    hours: z.number().min(0.5, 'Minimum 0.5 hours').max(24, 'Maximum 24 hours'),
  })
  
  // Add this below the schema
  type EntryFormValues = z.infer<typeof entrySchema>

// ─────────────────────────────────────────────────────────────
// Props
// ─────────────────────────────────────────────────────────────
interface EntryModalProps {
  isOpen: boolean
  onClose: () => void
  weekId: string
  date: string
  editingEntry: Entry | null
  onSuccess: (entry: Entry, isEdit: boolean) => void
}

// ─────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────
export default function EntryModal({
  isOpen,
  onClose,
  weekId,
  date,
  editingEntry,
  onSuccess,
}: EntryModalProps) {
  const isEdit = !!editingEntry
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<EntryFormValues>({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      project: '',
      workType: 'Bug fixes',
      description: '',
      hours: 1,
    },
  })

  const hours = watch('hours')

  // ── Populate form when editing ─────────────────────────────
  useEffect(() => {
    if (editingEntry) {
      reset({
        project: editingEntry.project,
        workType: editingEntry.workType,
        description: editingEntry.description,
        hours: editingEntry.hours,
      })
    } else {
      reset({
        project: '',
        workType: 'Bug fixes',
        description: '',
        hours: 1,
      })
    }
  }, [editingEntry, reset, isOpen])

  // ── Hours stepper ──────────────────────────────────────────
  const incrementHours = () => {
    if (hours < 24) setValue('hours', hours + 0.5)
  }

  const decrementHours = () => {
    if (hours > 0.5) setValue('hours', hours - 0.5)
  }

  // ── Submit ─────────────────────────────────────────────────
  const onSubmit = async (data: EntryFormValues) => {
    setIsLoading(true)
    try {
      const url = isEdit
        ? `/api/timesheets/${weekId}/entries/${editingEntry!.id}`
        : `/api/timesheets/${weekId}/entries`

      const method = isEdit ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, date }),
      })

      const json = await res.json()

      if (json.success) {
        toast.success(isEdit ? 'Entry updated!' : 'Entry added!')
        onSuccess(json.data, isEdit)
        reset()
      } else {
        toast.error(json.message ?? 'Something went wrong')
      }
    } catch {
      toast.error('Failed to save entry. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // ─────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Entry' : 'Add New Entry'}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >

        {/* ── Select Project ──────────────────────────────── */}
        <div className="flex flex-col gap-1.5 w-full  md:max-w-[70%]">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
            Select Project
            <span className="text-black">*</span>
            <Info size={13} className="text-gray-400" />
          </label>
          <div className="relative">
            <select
              {...register('project')}
              className={cn(
                'w-full h-10 px-4 text-sm border border-gray-300 rounded-lg bg-white appearance-none outline-none',
                'focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors',
                'text-gray-700 cursor-pointer',
                errors.project && 'border-red-500 focus:border-red-500 focus:ring-red-500'
              )}
            >
              <option value="">Project Name</option>
              {PROJECTS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            {/* Custom chevron */}
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          {errors.project && (
            <p className="text-xs text-red-500">{errors.project.message}</p>
          )}
        </div>

        {/* ── Type of Work ────────────────────────────────── */}
        <div className="flex flex-col gap-1.5 w-full  md:max-w-[70%]">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
            Type of Work
            <span className="text-black">*</span>
            <Info size={13} className="text-gray-400" />
          </label>
          <div className="relative">
            <select
              {...register('workType')}
              className={cn(
                'w-full h-10 px-4 text-sm border border-gray-300 rounded-lg bg-white appearance-none outline-none',
                'focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors',
                'text-gray-700 cursor-pointer',
                errors.workType && 'border-red-500 focus:border-red-500 focus:ring-red-500'
              )}
            >
              {WORK_TYPES.map((w) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          {errors.workType && (
            <p className="text-xs text-red-500">{errors.workType.message}</p>
          )}
        </div>

        {/* ── Task Description ────────────────────────────── */}
        <div className="flex flex-col gap-1.5 w-full  md:max-w-[85%]">
          <label className="text-sm font-medium text-gray-700">
            Task description
            <span className="text-black ml-0.5">*</span>
          </label>
          <textarea
            {...register('description')}
            rows={5}
            placeholder="Write text here ..."
            className={cn(
              'w-full px-4 py-4 text-sm border border-gray-300 rounded-lg outline-none resize-none min-h-[160px]',
              'placeholder:text-gray-400',
              'focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors',
              errors.description && 'border-red-500 focus:border-red-500 focus:ring-red-500'
            )}
          />
          <p className="text-xs text-gray-400">A note for extra info</p>
          {errors.description && (
            <p className="text-xs text-red-500">{errors.description.message}</p>
          )}
        </div>

        {/* ── Hours stepper ───────────────────────────────── */}
        <div className="flex flex-col gap-1.5 w-full max-w-[130px]">
          <label className="text-sm font-medium text-gray-700">
            Hours
            <span className="text-black ml-0.5">*</span>
          </label>
          <div className="inline-flex w-full overflow-hidden rounded-[10px] border-[1.5px] border-slate-300 bg-white shadow-sm">
            <button
              type="button"
              onClick={decrementHours}
              disabled={hours <= 0.5}
              className="flex h-10 w-10 items-center font-semibold justify-center bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Minus size={16} />
            </button>
            <span className="flex h-10 flex-1 items-center justify-center border-x border-slate-200 bg-white text-base font-semibold text-slate-900">
              {hours}
            </span>
            <button
              type="button"
              onClick={incrementHours}
              disabled={hours >= 24}
              className="flex h-10 w-10 items-center font-semibold justify-center bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
          {errors.hours && (
            <p className="text-xs text-red-500">{errors.hours.message}</p>
          )}
        </div>
        <div className="h-px w-full -mx-6 bg-gray-200"></div>
        {/* ── Actions ─────────────────────────────────────── */}
        <div className="flex flex-row items-center gap-3 pt-4 ">
          <Button
            type="submit"
            isLoading={isLoading}
            className="flex-1 py-2.5 rounded-lg bg-[#1C64F2]"
          >
            {isEdit ? 'Update entry' : 'Add entry'}
          </Button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>

      </form>
    </Modal>
  )
}