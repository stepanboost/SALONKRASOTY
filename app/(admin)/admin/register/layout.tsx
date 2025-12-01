import { Toaster } from "@/components/ui/toaster"

// Layout для страницы регистрации без админского layout
export default function RegisterLayout({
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

