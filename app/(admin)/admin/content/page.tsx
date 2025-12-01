"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { motion } from "framer-motion"
import { Edit, Plus, Trash2 } from "lucide-react"
import { services as initialServices } from "@/data/services"
import { masters as initialMasters } from "@/data/masters"
import { appointments as initialAppointments } from "@/data/appointments"
import { useState, useEffect } from "react"
import { Appointment, Service, Master } from "@/data/types"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { ServiceFormModal } from "@/components/admin/service-form-modal"
import { MasterFormModal } from "@/components/admin/master-form-modal"
import { useToast } from "@/components/ui/use-toast"

export default function ContentPage() {
  const { toast } = useToast()
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments)
  const [services, setServices] = useState<Service[]>(initialServices)
  const [masters, setMasters] = useState<Master[]>(initialMasters)
  const [activeTab, setActiveTab] = useState<"services" | "masters" | "offers">("services")
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false)
  const [isMasterModalOpen, setIsMasterModalOpen] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [editingMaster, setEditingMaster] = useState<Master | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    fetch("/api/booking")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setAppointments(data)
        }
      })
      .catch((err) => console.error("Ошибка загрузки записей:", err))

    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setServices(data)
        }
      })
      .catch((err) => console.error("Ошибка загрузки услуг:", err))

    fetch("/api/masters")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setMasters(data)
        }
      })
      .catch((err) => console.error("Ошибка загрузки мастеров:", err))
  }

  const handleDeleteService = async (id: string) => {
    if (!confirm("Вы уверены, что хотите удалить эту услугу?")) return

    try {
      const response = await fetch(`/api/services?id=${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast({
          title: "Успешно",
          description: "Услуга удалена",
          variant: "success",
        })
        loadData()
      } else {
        toast({
          title: "Ошибка",
          description: "Не удалось удалить услугу",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Произошла ошибка",
        variant: "destructive",
      })
    }
  }

  const handleDeleteMaster = async (id: string) => {
    if (!confirm("Вы уверены, что хотите удалить этого мастера?")) return

    try {
      const response = await fetch(`/api/masters?id=${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast({
          title: "Успешно",
          description: "Мастер удален",
          variant: "success",
        })
        loadData()
      } else {
        toast({
          title: "Ошибка",
          description: "Не удалось удалить мастера",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Произошла ошибка",
        variant: "destructive",
      })
    }
  }

  const servicePopularity = services.map((service) => ({
    name: service.name,
    count: appointments.filter((a) => a.serviceId === service.id).length,
    revenue: appointments.filter((a) => a.serviceId === service.id).length * service.price,
  }))

  const masterLoadData = masters.map((master) => ({
    name: master.name,
    appointments: appointments.filter((a) => a.masterId === master.id).length,
    services: master.services.length,
  }))

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-serif text-4xl font-bold text-[#111111] mb-2">
          Управление контентом
        </h1>
        <p className="text-[#1F1F1F]">Управление услугами, мастерами и предложениями</p>
      </motion.div>

      {/* Табы */}
      <div className="flex gap-2 border-b border-neutral-200">
        <button
          onClick={() => setActiveTab("services")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "services"
              ? "border-b-2 border-[#111111] text-[#111111]"
              : "text-[#1F1F1F] hover:text-[#111111]"
          }`}
        >
          Услуги
        </button>
        <button
          onClick={() => setActiveTab("masters")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "masters"
              ? "border-b-2 border-[#111111] text-[#111111]"
              : "text-[#1F1F1F] hover:text-[#111111]"
          }`}
        >
          Мастера
        </button>
        <button
          onClick={() => setActiveTab("offers")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "offers"
              ? "border-b-2 border-[#111111] text-[#111111]"
              : "text-[#1F1F1F] hover:text-[#111111]"
          }`}
        >
          Предложения
        </button>
      </div>

      {activeTab === "services" && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Услуги</CardTitle>
                  <p className="text-sm text-[#1F1F1F] mt-1">Список всех предоставляемых услуг</p>
                </div>
                <Button
                  onClick={() => {
                    setEditingService(null)
                    setIsServiceModalOpen(true)
                  }}
                  className="bg-pink-600 hover:bg-pink-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить услугу
                </Button>
              </CardHeader>
              <CardContent>
                <div className="h-64 mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={servicePopularity}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                      <XAxis dataKey="name" stroke="#1F1F1F" angle={-45} textAnchor="end" height={100} />
                      <YAxis stroke="#1F1F1F" />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="count" fill="#111111" name="Количество записей" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Название</TableHead>
                      <TableHead>Действия</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {services.map((service) => (
                      <TableRow key={service.id}>
                        <TableCell>{service.id}</TableCell>
                        <TableCell className="font-medium flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center">
                            <span className="text-pink-600 text-lg">💅</span>
                          </div>
                          {service.name}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setEditingService(service)
                                setIsServiceModalOpen(true)
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteService(service.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}

      {activeTab === "masters" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Мастера</CardTitle>
                <p className="text-sm text-[#1F1F1F] mt-1">Список всех мастеров</p>
              </div>
              <Button
                onClick={() => {
                  setEditingMaster(null)
                  setIsMasterModalOpen(true)
                }}
                className="bg-pink-600 hover:bg-pink-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Добавить мастера
              </Button>
            </CardHeader>
            <CardContent>
              <div className="h-64 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={masterLoadData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis dataKey="name" stroke="#1F1F1F" />
                    <YAxis stroke="#1F1F1F" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="appointments" fill="#111111" name="Записей" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="services" fill="#3B82F6" name="Услуг" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Имя</TableHead>
                    <TableHead>Услуги</TableHead>
                    <TableHead>Действия</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {masters.map((master) => (
                    <TableRow key={master.id}>
                      <TableCell>{master.id}</TableCell>
                      <TableCell className="font-medium">{master.name}</TableCell>
                      <TableCell>
                        <span className="text-sm text-[#1F1F1F]">
                          {master.services.length} услуг
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setEditingMaster(master)
                              setIsMasterModalOpen(true)
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteMaster(master.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {activeTab === "offers" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Предложения</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#1F1F1F]">Раздел предложений</p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <ServiceFormModal
        isOpen={isServiceModalOpen}
        onClose={() => {
          setIsServiceModalOpen(false)
          setEditingService(null)
        }}
        service={editingService}
        onSuccess={loadData}
      />

      <MasterFormModal
        isOpen={isMasterModalOpen}
        onClose={() => {
          setIsMasterModalOpen(false)
          setEditingMaster(null)
        }}
        master={editingMaster}
        services={services}
        onSuccess={loadData}
      />
    </div>
  )
}

