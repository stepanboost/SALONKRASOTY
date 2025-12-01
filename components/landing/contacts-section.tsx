"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export function ContactsSection() {
  return (
    <section id="contacts" className="py-32 px-6 md:px-10 premium-bg-alt relative">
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
              Свяжитесь с нами
            </span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#111111] mb-6 leading-tight">
            Контакты
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div>
              <h3 className="font-serif text-3xl font-bold text-[#111111] mb-2">
                Beauty Salon
              </h3>
              <p className="text-lg text-[#1F1F1F]/70 font-light">
                Ваша красота — наша страсть
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-[#E5E5E5] group-hover:border-[#111111] transition-colors">
                  <MapPin className="h-6 w-6 text-[#111111]" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wider text-[#1F1F1F]/60 mb-1">Адрес</p>
                  <p className="text-lg text-[#1F1F1F] font-medium">г. Бишкек, пр. Чуй, 168</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-[#E5E5E5] group-hover:border-[#111111] transition-colors">
                  <Phone className="h-6 w-6 text-[#111111]" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wider text-[#1F1F1F]/60 mb-1">Телефон</p>
                  <p className="text-lg text-[#1F1F1F] font-medium">+996 (312) 62-45-67</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-[#E5E5E5] group-hover:border-[#111111] transition-colors">
                  <Clock className="h-6 w-6 text-[#111111]" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wider text-[#1F1F1F]/60 mb-1">Часы работы</p>
                  <p className="text-lg text-[#1F1F1F] font-medium">Пн-Вс: 9:00–21:00</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <a href="tel:+996312624567">
                <Button variant="outline" className="border-2 px-6">
                  Позвонить
                </Button>
              </a>
              <Button variant="outline" className="border-2 px-6">
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
              <a
                href="https://maps.google.com/?q=Бишкек,+пр.+Чуй,+168"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="border-2 px-6">
                  Маршрут
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="premium-card rounded-3xl h-full min-h-[400px] flex items-center justify-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-50" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.02),transparent_70%)]" />
            <div className="relative z-10 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-100 to-rose-100 flex items-center justify-center">
                <MapPin className="h-10 w-10 text-[#111111]" />
              </div>
              <p className="text-neutral-400 text-sm uppercase tracking-wider">Карта</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

