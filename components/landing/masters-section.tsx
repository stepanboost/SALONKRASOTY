"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { masters } from "@/data/masters"
import { services } from "@/data/services"
import { getMasterServices } from "@/data/masters"
import { ArrowRight } from "lucide-react"
import { BookingModal } from "./booking-modal"

export function MastersSection() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedMasterId, setSelectedMasterId] = useState<string | undefined>()
  return (
    <section id="masters" className="py-32 px-6 md:px-10 premium-bg-alt relative">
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
              Наша команда
            </span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#111111] mb-6 leading-tight">
            Мастера
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {masters.map((master, index) => {
            const masterServices = getMasterServices(master.id)
            return (
              <motion.div
                key={master.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="h-full premium-card rounded-3xl overflow-hidden group">
                  <div className="relative h-72 bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-100 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.03),transparent_70%)]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-100 to-rose-100 flex items-center justify-center shadow-lg">
                        <span className="text-4xl font-serif font-bold text-[#111111]">
                          {master.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="mb-6">
                      <h3 className="font-serif text-3xl font-bold text-[#111111] mb-2">
                        {master.name}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.15em] text-[#1F1F1F]/60 font-medium">
                        Мастер
                      </p>
                    </div>
                    
                    <div className="space-y-4 mb-8 pb-8 border-b border-[#E5E5E5]">
                      {masterServices.map((service) => (
                        <div key={service.id} className="flex justify-between items-center group/item">
                          <span className="text-base text-[#1F1F1F] group-hover/item:text-[#111111] transition-colors">
                            {service.name}
                          </span>
                          <span className="text-base font-semibold text-[#111111]">
                            {service.price} <span className="text-sm font-normal text-[#1F1F1F]/60">сом</span>
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        const masterServices = getMasterServices(master.id)
                        if (masterServices.length > 0) {
                          setSelectedMasterId(master.id)
                          setIsBookingOpen(true)
                        }
                      }}
                      className="inline-flex items-center gap-3 text-base font-medium text-[#111111] group/link"
                    >
                      <span className="border-b-2 border-transparent group-hover/link:border-[#111111] transition-colors">
                        Записаться к мастеру
                      </span>
                      <ArrowRight className="h-5 w-5 transition-transform group-hover/link:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => {
          setIsBookingOpen(false)
          setSelectedMasterId(undefined)
        }}
        initialMasterId={selectedMasterId}
      />
    </section>
  )
}

