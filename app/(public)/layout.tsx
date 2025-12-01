import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Toaster } from "@/components/ui/toaster"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <Toaster />
    </>
  )
}

