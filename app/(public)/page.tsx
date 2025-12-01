import { Hero } from "@/components/landing/hero"
import { Benefits } from "@/components/landing/benefits"
import { ServicesSection } from "@/components/landing/services-section"
import { MastersSection } from "@/components/landing/masters-section"
import { AboutSection } from "@/components/landing/about-section"
import { ContactsSection } from "@/components/landing/contacts-section"

export default function Home() {
  return (
    <div className="min-h-screen relative z-10">
      <Hero />
      <Benefits />
      <ServicesSection />
      <MastersSection />
      <AboutSection />
      <ContactsSection />
    </div>
  )
}

