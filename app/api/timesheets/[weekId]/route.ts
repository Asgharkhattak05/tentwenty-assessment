import { NextResponse } from 'next/server'
import { weeks } from '@/data/weeks'
import { ApiResponse, Week } from '@/types'

// --------------------------------------------------------
// GET /api/timesheets/:weekId
// Returns a single week by id
// --------------------------------------------------------
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ weekId: string }> }
) {
  const { weekId } = await params
  const week = weeks.find((w) => w.id === weekId)

  if (!week) {
    return NextResponse.json(
      { success: false, message: 'Week not found' },
      { status: 404 }
    )
  }

  const response: ApiResponse<Week> = {
    success: true,
    data: week,
  }

  return NextResponse.json(response)
}