import { Toaster } from "@/components/ui/toaster"

// Layout для страницы редиректа без админского layout
export default function AdminRedirectLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <Toaster />
    </>
  )
}

