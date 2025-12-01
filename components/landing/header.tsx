"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { BookingModal } from "./booking-modal"

export function Header() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const scrollToSection = (id: string) => {
    if (typeof window !== "undefined") {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-neutral-200/50 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="font-serif text-2xl md:text-3xl font-bold text-[#111111] tracking-tight hover:opacity-80 transition-opacity">
            Beauty Salon
          </Link>
          
          <nav className="hidden md:flex items-center gap-10">
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm font-medium text-[#1F1F1F] hover:text-[#111111] transition-colors relative group"
            >
              Услуги
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#111111] group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("masters")}
              className="text-sm font-medium text-[#1F1F1F] hover:text-[#111111] transition-colors relative group"
            >
              Мастера
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#111111] group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium text-[#1F1F1F] hover:text-[#111111] transition-colors relative group"
            >
              О салоне
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#111111] group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("contacts")}
              className="text-sm font-medium text-[#1F1F1F] hover:text-[#111111] transition-colors relative group"
            >
              Контакты
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#111111] group-hover:w-full transition-all duration-300" />
            </button>
          </nav>

          <Button 
            variant="outline" 
            size="sm" 
            className="border-2 font-medium hover:shadow-md transition-all"
            onClick={() => setIsBookingOpen(true)}
          >
            Записаться
          </Button>
        </div>
      </div>
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </motion.header>
  )
}

