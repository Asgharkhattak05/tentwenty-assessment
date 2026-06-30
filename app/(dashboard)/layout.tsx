import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f8f8]">
      <Navbar />

      {/* ── Page content ───────────────────────────────────── */}
      <main className="flex-1 w-full">
        {/* max-w keeps content centered on ultra-wide screens */}
        <div className="
          max-w-7xl mx-auto
          w-full
          px-4 sm:px-12 lg:px-24
          py-3 sm:py-6
          3xl:max-w-[1600px]
        ">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  )
}