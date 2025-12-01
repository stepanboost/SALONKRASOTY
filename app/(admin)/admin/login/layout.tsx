import { Toaster } from "@/components/ui/toaster"

// Layout для страницы логина без админского layout
export default function LoginLayout({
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

