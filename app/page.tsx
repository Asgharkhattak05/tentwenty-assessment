'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

export default function HomePage() {
  const router = useRouter()
  const { status } = useSession()

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/timesheets')
    }
    if (status === 'unauthenticated') {
      router.replace('/login')
    }
  }, [status, router])

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center px-6 py-8 rounded-3xl shadow-lg bg-white">
        <p className="text-sm text-gray-500">Redirecting to the correct page...</p>
      </div>
    </main>
  )
}
