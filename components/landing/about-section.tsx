"use client"

import { motion } from "framer-motion"

export function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 md:px-10 premium-bg relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div>
            <div className="inline-block mb-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#1F1F1F]/60 font-medium">
                О нас
              </span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#111111] mb-12 leading-tight">
              О салоне
            </h2>
          </div>
          
          <div className="space-y-6 text-lg md:text-xl text-[#1F1F1F]/80 leading-relaxed">
            <p className="font-light">
              Beauty Salon — это место, где встречаются профессионализм и роскошь. 
              Мы создали пространство, где каждый гость может почувствовать себя особенным, 
              получив услуги высочайшего качества в атмосфере уюта и комфорта.
            </p>
            
            <p className="font-light">
              Наша команда состоит из опытных мастеров, которые постоянно совершенствуют свои навыки 
              и следят за последними трендами в индустрии красоты. Мы используем только премиум-косметику 
              и профессиональное оборудование, чтобы гарантировать безупречный результат.
            </p>
            
            <p className="font-light">
              Философия нашего салона основана на индивидуальном подходе к каждому клиенту. 
              Мы внимательно прислушиваемся к вашим пожеланиям и создаём образы, которые подчёркивают 
              вашу естественную красоту и уникальность.
            </p>
          </div>

          <div className="pt-8 mt-12 border-t border-[#E5E5E5]">
            <ul className="grid md:grid-cols-3 gap-6">
              <li className="flex items-center gap-4 group">
                <div className="w-2 h-2 bg-[#111111] rounded-full group-hover:scale-150 transition-transform" />
                <span className="text-lg text-[#1F1F1F] font-medium">Премиум-косметика</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-2 h-2 bg-[#111111] rounded-full group-hover:scale-150 transition-transform" />
                <span className="text-lg text-[#1F1F1F] font-medium">Опытные мастера</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-2 h-2 bg-[#111111] rounded-full group-hover:scale-150 transition-transform" />
                <span className="text-lg text-[#1F1F1F] font-medium">Уютные кабинеты</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

