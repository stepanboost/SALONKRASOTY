"use client"

import { useState, useEffect } from "react"
import { X, Check, ArrowLeft, ArrowRight, User, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { services } from "@/data/services"
import { masters } from "@/data/masters"
import { useToast } from "@/components/ui/use-toast"
import { motion, AnimatePresence } from "framer-motion"

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  initialServiceId?: string
  initialMasterId?: string
}

export function BookingModal({ isOpen, onClose, initialServiceId, initialMasterId }: BookingModalProps) {
  const { toast } = useToast()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    serviceId: initialServiceId || "",
    name: "",
    phone: "",
    masterId: initialMasterId || "",
    date: "",
    time: "",
  })

  const selectedService = services.find((s) => s.id === formData.serviceId)
  const selectedMaster = masters.find((m) => m.id === formData.masterId)
  const filteredMasters = formData.serviceId
    ? masters.filter((m) => m.services.includes(formData.serviceId))
    : masters

  useEffect(() => {
    if (isOpen) {
      // Инициализация при открытии
      if (initialServiceId) {
        setFormData({
          serviceId: initialServiceId,
          name: "",
          phone: "",
          masterId: initialMasterId || "",
          date: "",
          time: "",
        })
        setStep(2)
      } else if (initialMasterId) {
        // Если выбран мастер, нужно найти его услуги
        const master = masters.find((m) => m.id === initialMasterId)
        if (master && master.services.length > 0) {
          setFormData({
            serviceId: master.services[0],
            name: "",
            phone: "",
            masterId: initialMasterId,
            date: "",
            time: "",
          })
          setStep(3)
        } else {
          setStep(1)
        }
      } else {
        setFormData({
          serviceId: "",
          name: "",
          phone: "",
          masterId: "",
          date: "",
          time: "",
        })
        setStep(1)
      }
    }
  }, [isOpen, initialServiceId, initialMasterId])

  // Генерация доступных временных слотов
  const generateTimeSlots = (date: string) => {
    if (!date) return []
    const slots = []
    const selectedDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    if (selectedDate < today) return []

    const startHour = 9
    const endHour = 21
    const interval = 30 // минут

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += interval) {
        const time = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
        slots.push(time)
      }
    }
    return slots
  }

  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 0; i < 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push(date)
    }
    return dates
  }

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr)
    const days = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"]
    const months = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"]
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}.`
  }

  const formatFullDate = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr)
    const months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
    const days = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"]
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} г.`
  }

  const handleNext = () => {
    if (step === 1 && !formData.serviceId) return
    if (step === 2 && (!formData.name || !formData.phone)) return
    if (step === 3 && !formData.masterId) return
    if (step === 4 && (!formData.date || !formData.time)) return
    setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleConfirm = async () => {
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          status: "pending",
          createdAt: new Date().toISOString(),
        }),
      })

      if (response.ok) {
        toast({
          title: "Запись подтверждена",
          description: "Ваша запись успешно создана.",
          variant: "success",
        })
        // Сброс формы
        setStep(1)
        setFormData({
          serviceId: initialServiceId || "",
          name: "",
          phone: "",
          masterId: initialMasterId || "",
          date: "",
          time: "",
        })
        onClose()
        // Обновление страницы для обновления дашборда (если открыт)
        if (typeof window !== "undefined" && window.location.pathname.includes("/admin")) {
          window.location.reload()
        }
      } else {
        throw new Error("Ошибка создания записи")
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Не удалось создать запись. Попробуйте позже.",
        variant: "destructive",
      })
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-4 pointer-events-none">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[95vh] overflow-hidden pointer-events-auto border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-neutral-200 px-6 py-5 flex items-center justify-between z-10 backdrop-blur-sm bg-white/95">
          <h2 className="text-2xl font-bold text-[#111111]">Онлайн запись</h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-[#1F1F1F]" />
          </button>
        </div>

        {/* Progress */}
        <div className="px-6 py-5 border-b border-neutral-200 bg-neutral-50/50">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      s < step
                        ? "bg-[#111111] border-[#111111]"
                        : s === step
                        ? "bg-[#111111] border-[#111111]"
                        : "bg-white border-neutral-300"
                    }`}
                  >
                    {s < step ? (
                      <Check className="h-5 w-5 text-white" />
                    ) : (
                      <span className={`text-sm font-medium ${s === step ? "text-white" : "text-neutral-400"}`}>
                        {s}
                      </span>
                    )}
                  </div>
                </div>
                {s < 5 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 transition-all ${
                      s < step ? "bg-[#111111]" : "bg-neutral-300"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(95vh-200px)]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold mb-5 text-[#111111]">Выберите услугу</h3>
                <div className="space-y-3">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, serviceId: service.id, masterId: "" }))
                        setTimeout(() => setStep(2), 300)
                      }}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                        formData.serviceId === service.id
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-neutral-200 bg-white hover:border-[#111111] hover:bg-neutral-50"
                      }`}
                    >
                      <div className="font-semibold text-lg mb-1">{service.name}</div>
                      <div className={`text-sm ${formData.serviceId === service.id ? "text-white/80" : "text-neutral-600"}`}>
                        Выберите эту услугу для просмотра доступных мастеров
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold mb-4">Контактная информация</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                      <User className="h-4 w-4" />
                      Ваше имя (2-100 символов)
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="border-pink-200 focus:border-pink-500"
                      placeholder="Введите ваше имя"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                      <Phone className="h-4 w-4" />
                      Номер телефона (3-20 символов)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="border-pink-200 focus:border-pink-500"
                      placeholder="+996..."
                    />
                  </div>
                  <p className="text-sm text-neutral-500">
                    Далее вы сможете выбрать услугу, мастера и удобное время для записи.
                  </p>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold mb-5 text-[#111111]">Выберите мастера</h3>
                <div className="space-y-3">
                  {filteredMasters.map((master) => {
                    return (
                      <button
                        key={master.id}
                        onClick={() => setFormData((prev) => ({ ...prev, masterId: master.id }))}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                          formData.masterId === master.id
                            ? "border-[#111111] bg-[#111111] text-white"
                            : "border-neutral-200 bg-white hover:border-[#111111] hover:bg-neutral-50"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
                            formData.masterId === master.id
                              ? "bg-white/20 text-white"
                              : "bg-[#111111] text-white"
                          }`}>
                            {master.name.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-lg mb-1">{master.name}</div>
                            <div className={`text-sm mb-2 ${formData.masterId === master.id ? "text-white/70" : "text-neutral-500"}`}>
                              Мастер
                            </div>
                            {selectedService && (
                              <div className="flex items-center gap-4 text-sm">
                                <div className={`flex items-center gap-1 ${formData.masterId === master.id ? "text-white/70" : "text-neutral-500"}`}>
                                  <Clock className="h-4 w-4" />
                                  {selectedService.duration} мин
                                </div>
                                <div className={`font-semibold ${formData.masterId === master.id ? "text-white" : "text-[#111111]"}`}>
                                  {selectedService.price} сом
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold mb-2">Выберите время</h3>
                <p className="text-sm text-neutral-600 mb-4">Доступное время:</p>
                <div className="space-y-4">
                  {getAvailableDates().map((date) => {
                    const dateStr = date.toISOString().split("T")[0]
                    const slots = generateTimeSlots(dateStr)
                    if (slots.length === 0) return null
                    return (
                      <div key={dateStr}>
                        <div className="font-medium mb-2">{formatDate(dateStr)}</div>
                        <div className="grid grid-cols-4 gap-2">
                          {slots.map((time) => {
                            const isSelected = formData.date === dateStr && formData.time === time
                            return (
                              <button
                                key={time}
                                onClick={() => setFormData({ ...formData, date: dateStr, time })}
                                className={`p-2 rounded-lg text-sm border transition-all ${
                                  isSelected
                                    ? "bg-pink-600 text-white border-pink-600"
                                    : "bg-white border-pink-200 hover:border-pink-300"
                                }`}
                              >
                                {time}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold mb-5 text-[#111111]">Подтверждение записи</h3>
                <div className="space-y-4 bg-neutral-50 rounded-xl p-5 border border-neutral-200">
                  <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                    <span className="text-neutral-600 text-sm">Имя:</span>
                    <span className="font-medium text-[#111111]">{formData.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                    <span className="text-neutral-600 text-sm">Телефон:</span>
                    <span className="font-medium text-[#111111]">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                    <span className="text-neutral-600 text-sm">Услуга:</span>
                    <span className="font-medium text-[#111111]">{selectedService?.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                    <span className="text-neutral-600 text-sm">Мастер:</span>
                    <span className="font-medium text-[#111111]">{selectedMaster?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                    <span className="text-neutral-600 text-sm">Время:</span>
                    <span className="font-medium text-[#111111] text-sm">
                      {formatFullDate(formData.date)} в {formData.time}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                    <span className="text-neutral-600 text-sm">Длительность:</span>
                    <span className="font-medium text-[#111111]">{selectedService?.duration} мин</span>
                  </div>
                  <div className="flex justify-between items-center pt-3">
                    <span className="text-neutral-600 font-medium">Стоимость:</span>
                    <span className="font-bold text-[#111111] text-xl">
                      {selectedService?.price} сом
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-neutral-200 px-6 py-5 flex justify-between backdrop-blur-sm bg-white/95">
          {step > 1 && (
            <Button 
              variant="outline" 
              onClick={handleBack} 
              className="border-2 border-neutral-200 text-[#111111] hover:bg-neutral-50"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Назад
            </Button>
          )}
          <div className="flex-1" />
          {step < 5 ? (
            <Button 
              onClick={handleNext} 
              className="bg-[#111111] text-white hover:bg-[#1F1F1F] border-2 border-[#111111]"
            >
              Далее
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button 
              onClick={handleConfirm} 
              className="bg-[#111111] text-white hover:bg-[#1F1F1F] border-2 border-[#111111]"
            >
              <Check className="h-4 w-4 mr-2" />
              Подтвердить запись
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  )
}

