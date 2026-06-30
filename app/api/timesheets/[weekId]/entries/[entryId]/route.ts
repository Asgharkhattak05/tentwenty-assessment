import { NextResponse } from 'next/server'
import { entries } from '@/data/entries'
import { ApiResponse, Entry } from '@/types'

// --------------------------------------------------------
// PUT /api/timesheets/:weekId/entries/:entryId
// Updates an existing entry
// --------------------------------------------------------
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ weekId: string; entryId: string }> }
) {
  const { entryId } = await params
  const body = await request.json()

  const index = entries.findIndex((e) => e.id === entryId)

  if (index === -1) {
    return NextResponse.json(
      { success: false, message: 'Entry not found' },
      { status: 404 }
    )
  }

  const updated: Entry = {
    ...entries[index],
    project: body.project ?? entries[index].project,
    workType: body.workType ?? entries[index].workType,
    description: body.description ?? entries[index].description,
    hours: body.hours ?? entries[index].hours,
  }

  entries[index] = updated

  const response: ApiResponse<Entry> = {
    success: true,
    data: updated,
    message: 'Entry updated successfully',
  }

  return NextResponse.json(response)
}

// --------------------------------------------------------
// DELETE /api/timesheets/:weekId/entries/:entryId
// Deletes an entry
// --------------------------------------------------------
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ weekId: string; entryId: string }> }
) {
  const { entryId } = await params
  const index = entries.findIndex((e) => e.id === entryId)

  if (index === -1) {
    return NextResponse.json(
      { success: false, message: 'Entry not found' },
      { status: 404 }
    )
  }

  entries.splice(index, 1)

  const response: ApiResponse<null> = {
    success: true,
    data: null,
    message: 'Entry deleted successfully',
  }

  return NextResponse.json(response)
}