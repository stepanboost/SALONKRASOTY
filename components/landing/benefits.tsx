"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Sparkles, Calendar, Home } from "lucide-react"

const benefits = [
  {
    icon: Sparkles,
    title: "Премиум услуги",
    description: "Маникюр, педикюр, стрижки, окрашивание от ведущих мастеров",
  },
  {
    icon: Calendar,
    title: "Удобная запись",
    description: "Онлайн бронирование в удобное время с подтверждением",
  },
  {
    icon: Home,
    title: "Роскошная атмосфера",
    description: "Современный интерьер и комфортные условия для отдыха",
  },
]

export function Benefits() {
  return (
    <section className="py-32 px-6 md:px-10 premium-bg-alt relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="h-full premium-card rounded-3xl p-10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-50/50 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#111111] to-[#1F1F1F] flex items-center justify-center mb-4 shadow-lg">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-4 text-[#111111]">
                      {benefit.title}
                    </h3>
                    <p className="text-base text-[#1F1F1F]/80 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

