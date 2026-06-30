import { Metadata } from 'next'
import TimesheetTable from '@/components/timesheets/TimesheetTable'

export const metadata: Metadata = {
  title: 'Timesheets — ticktock',
}

export default function TimesheetsPage() {
  return (
    <div className="pt-6 ">
      <div className="mx-auto max-w-7xl">
        <TimesheetTable />
      </div>
    </div>
  )
}
