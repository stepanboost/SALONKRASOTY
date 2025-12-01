"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Phone, MapPin } from "lucide-react"
import { BookingModal } from "./booking-modal"

export function Hero() {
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
    <section className="pt-40 pb-40 px-6 md:px-12 lg:px-16 premium-bg relative overflow-hidden">
      {/* Декоративные элементы */}
      <div className="absolute top-32 right-20 w-[500px] h-[500px] bg-gradient-to-br from-amber-50/20 to-transparent rounded-full blur-3xl pointer-events-none hidden lg:block" />
      <div className="absolute bottom-32 left-20 w-[400px] h-[400px] bg-gradient-to-tr from-rose-50/15 to-transparent rounded-full blur-3xl pointer-events-none hidden lg:block" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-20 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 lg:space-y-12"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-block"
              >
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#1F1F1F]/40 font-medium">
                  Премиум салон красоты
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-[72px] 2xl:text-[80px] font-bold text-[#111111] leading-[1.08] tracking-[-0.02em]"
              >
                Салон красоты
                <br />
                <span className="text-[#1F1F1F] font-normal">премиум класса</span>
              </motion.h1>
            </div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-base md:text-lg lg:text-xl text-[#1F1F1F]/65 leading-[1.75] max-w-2xl font-light pr-8"
            >
              Откройте для себя мир красоты и роскоши в нашем салоне. Профессиональные мастера, качественные услуги и атмосфера релакса.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="space-y-3.5 pt-1"
            >
              <div className="flex items-center gap-3.5 text-[#1F1F1F] group cursor-default">
                <div className="p-2.5 rounded-xl bg-white/80 backdrop-blur-sm border border-[#E5E5E5] group-hover:border-[#111111] transition-all duration-300 shadow-sm">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium tracking-wide">г. Бишкек, пр. Чуй, 168</span>
              </div>
              <div className="flex items-center gap-3.5 text-[#1F1F1F] group cursor-default">
                <div className="p-2.5 rounded-xl bg-white/80 backdrop-blur-sm border border-[#E5E5E5] group-hover:border-[#111111] transition-all duration-300 shadow-sm">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium tracking-wide">+996 (312) 62-45-67</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Button 
                size="lg" 
                className="text-sm px-12 py-6 h-auto font-medium shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
                onClick={() => setIsBookingOpen(true)}
              >
                Записаться сейчас
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-sm px-12 py-6 h-auto font-medium border-2 hover:bg-[#111111] hover:text-white transition-all duration-300 rounded-xl"
                onClick={() => scrollToSection("services")}
              >
                Наши услуги
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:pl-8"
          >
            <div className="relative aspect-[4/3] lg:aspect-[5/4] rounded-[32px] overflow-hidden premium-card shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-neutral-100/80 to-neutral-50" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_50%,rgba(0,0,0,0.02),transparent_60%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-100/80 to-rose-100/80 backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/50"
                  >
                    <span className="text-3xl">✨</span>
                  </motion.div>
                  <p className="text-neutral-400 text-[10px] uppercase tracking-[0.4em] font-medium">
                    Beauty Salon
                  </p>
                  <p className="text-neutral-300 text-[9px] uppercase tracking-[0.2em]">
                    Interior
                  </p>
                </div>
              </div>
            </div>
            {/* Декоративная рамка */}
            <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-br from-neutral-200/20 to-transparent blur-xl -z-10 hidden lg:block" />
          </motion.div>
        </div>
      </div>
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </section>
  )
}

