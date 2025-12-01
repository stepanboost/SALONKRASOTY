import { AdminSidebar } from "@/components/admin/sidebar"
import { AdminTopbar } from "@/components/admin/topbar"
import { Toaster } from "@/components/ui/toaster"

export const dynamic = 'force-dynamic'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AdminSidebar />
      <div className="md:ml-64">
        <AdminTopbar />
        <main className="p-6 md:p-10">{children}</main>
      </div>
      <Toaster />
    </div>
  )
}

