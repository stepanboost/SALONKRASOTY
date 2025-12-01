"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { services } from "@/data/services"
import { BookingModal } from "./booking-modal"

export function ServicesSection() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>()
  return (
    <section id="services" className="py-32 px-6 md:px-10 premium-bg relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#1F1F1F]/60 font-medium">
              Наши услуги
            </span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#111111] mb-6 leading-tight">
            Услуги
          </h2>
          <p className="text-xl text-[#1F1F1F]/70 max-w-2xl mx-auto leading-relaxed">
            Широкий спектр услуг красоты от профессиональных мастеров
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="h-full premium-card rounded-3xl overflow-hidden group">
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-serif text-2xl font-bold text-[#111111]">
                      {service.name}
                    </h3>
                    <div className="w-1 h-12 bg-gradient-to-b from-amber-200 to-rose-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-base text-[#1F1F1F]/70 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between mb-6 pt-6 border-t border-[#E5E5E5]">
                    <span className="text-2xl font-bold text-[#111111]">
                      {service.price} <span className="text-lg font-normal text-[#1F1F1F]/60">сом</span>
                    </span>
                    <span className="text-sm text-[#1F1F1F]/50">
                      ~{service.duration} мин
                    </span>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full border-2 hover:bg-[#111111] hover:text-white transition-all duration-300"
                    onClick={() => {
                      setSelectedServiceId(service.id)
                      setIsBookingOpen(true)
                    }}
                  >
                    Записаться
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => {
          setIsBookingOpen(false)
          setSelectedServiceId(undefined)
        }}
        initialServiceId={selectedServiceId}
      />
    </section>
  )
}

