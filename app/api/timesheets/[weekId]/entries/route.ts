import { NextResponse } from 'next/server'
import { entries } from '@/data/entries'
import { ApiResponse, Entry } from '@/types'

// --------------------------------------------------------
// GET /api/timesheets/:weekId/entries
// Returns all entries for a specific week
// --------------------------------------------------------
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ weekId: string }> }
) {
  const { weekId } = await params
  const weekEntries = entries.filter((e) => e.weekId === weekId)

  const response: ApiResponse<Entry[]> = {
    success: true,
    data: weekEntries,
  }

  return NextResponse.json(response)
}

// --------------------------------------------------------
// POST /api/timesheets/:weekId/entries
// Adds a new entry to a week
// --------------------------------------------------------
export async function POST(
  request: Request,
  { params }: { params: Promise<{ weekId: string }> }
) {
  const { weekId } = await params
  const body = await request.json()

  const newEntry: Entry = {
    id: `e${Date.now()}`,
    weekId,
    date: body.date,
    project: body.project,
    workType: body.workType,
    description: body.description,
    hours: body.hours,
  }

  // In a real app this would save to DB
  // Here we just return the new entry
  entries.push(newEntry)

  const response: ApiResponse<Entry> = {
    success: true,
    data: newEntry,
    message: 'Entry created successfully',
  }

  return NextResponse.json(response, { status: 201 })
}