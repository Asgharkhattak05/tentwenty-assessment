import { NextResponse } from 'next/server'
import { weeks } from '@/data/weeks'
import { ApiResponse, Week } from '@/types'

// --------------------------------------------------------
// GET /api/timesheets
// Returns all weeks with optional status filter
// --------------------------------------------------------
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '5')

  let filtered = [...weeks]

  // Filter by status if provided
  if (status && status !== 'ALL') {
    filtered = filtered.filter((w) => w.status === status)
  }

  // Pagination
  const total = filtered.length
  const totalPages = Math.ceil(total / limit)
  const start = (page - 1) * limit
  const end = start + limit
  const paginated = filtered.slice(start, end)

  const response: ApiResponse<{
    weeks: Week[]
    total: number
    totalPages: number
    currentPage: number
  }> = {
    success: true,
    data: {
      weeks: paginated,
      total,
      totalPages,
      currentPage: page,
    },
  }

  return NextResponse.json(response)
}