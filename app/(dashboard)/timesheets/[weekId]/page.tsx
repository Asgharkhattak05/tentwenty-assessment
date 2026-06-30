import { Metadata } from 'next'
import WeeklyView from '@/components/timesheets/WeeklyView'

export const metadata: Metadata = {
  title: 'Week Detail — ticktock',
}

export default async function WeekDetailPage({
  params,
}: {
  params: Promise<{ weekId: string }>
}) {
  const { weekId } = await params
  return <WeeklyView weekId={weekId} />
}