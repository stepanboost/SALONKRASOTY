"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Master, Service } from "@/data/types"
import { useToast } from "@/components/ui/use-toast"
import { motion } from "framer-motion"

interface MasterFormModalProps {
  isOpen: boolean
  onClose: () => void
  master?: Master | null
  services: Service[]
  onSuccess: () => void
}

export function MasterFormModal({ isOpen, onClose, master, services, onSuccess }: MasterFormModalProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    services: [] as string[],
    photo: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (master) {
      setFormData({
        name: master.name,
        services: master.services,
        photo: master.photo || "",
      })
    } else {
      setFormData({
        name: "",
        services: [],
        photo: "",
      })
    }
  }, [master, isOpen])

  const handleServiceToggle = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((id) => id !== serviceId)
        : [...prev.services, serviceId],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const url = "/api/masters"
      const method = master ? "PUT" : "POST"
      const body = master
        ? { id: master.id, ...formData }
        : formData

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: "Успешно",
          description: master ? "Мастер обновлен" : "Мастер создан",
          variant: "success",
        })
        onSuccess()
        onClose()
      } else {
        toast({
          title: "Ошибка",
          description: data.error || "Не удалось сохранить мастера",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Произошла ошибка",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-[#111111]">
            {master ? "Редактировать мастера" : "Добавить мастера"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Имя мастера</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="border-neutral-200 focus:border-[#111111]"
              placeholder="Например: Анна"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="photo">Фото (URL)</Label>
            <Input
              id="photo"
              type="url"
              value={formData.photo}
              onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
              className="border-neutral-200 focus:border-[#111111]"
              placeholder="https://..."
            />
          </div>

          <div className="space-y-3">
            <Label>Услуги</Label>
            <div className="border border-neutral-200 rounded-lg p-4 max-h-64 overflow-y-auto">
              {services.map((service) => (
                <div key={service.id} className="flex items-center space-x-2 py-2">
                  <Checkbox
                    id={`service-${service.id}`}
                    checked={formData.services.includes(service.id)}
                    onCheckedChange={() => handleServiceToggle(service.id)}
                  />
                  <label
                    htmlFor={`service-${service.id}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {service.name} ({service.price} сом)
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Отмена
            </Button>
            <Button type="submit" className="bg-[#111111] hover:bg-[#1F1F1F]" disabled={isLoading}>
              {isLoading ? "Сохранение..." : master ? "Сохранить" : "Создать"}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

