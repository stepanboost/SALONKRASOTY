"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { appointments as initialAppointments } from "@/data/appointments"
import { services } from "@/data/services"
import { masters } from "@/data/masters"
import { motion } from "framer-motion"
import { Appointment } from "@/data/types"
import { Plus } from "lucide-react"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

const statusLabels: Record<string, string> = {
  pending: "Ожидает",
  confirmed: "Подтверждено",
  completed: "Завершено",
  cancelled: "Отменено",
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments)

  useEffect(() => {
    // Загружаем записи из API
    const loadAppointments = () => {
      fetch("/api/booking")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setAppointments(data)
          }
        })
        .catch((err) => console.error("Ошибка загрузки записей:", err))
    }
    
    loadAppointments()
    // Обновляем каждые 5 секунд для получения новых записей
    const interval = setInterval(loadAppointments, 5000)
    return () => clearInterval(interval)
  }, [])

  const getServiceName = (serviceId: string) => {
    return services.find((s) => s.id === serviceId)?.name || "—"
  }

  const getMasterName = (masterId?: string) => {
    if (!masterId) return "—"
    return masters.find((m) => m.id === masterId)?.name || "—"
  }

  const statusChartData = [
    { name: "Ожидает", value: appointments.filter((a) => a.status === "pending").length, color: "#F59E0B" },
    { name: "Подтверждено", value: appointments.filter((a) => a.status === "confirmed").length, color: "#10B981" },
    { name: "Завершено", value: appointments.filter((a) => a.status === "completed").length, color: "#3B82F6" },
    { name: "Отменено", value: appointments.filter((a) => a.status === "cancelled").length, color: "#EF4444" },
  ]

  const dailyAppointments = appointments.reduce((acc, apt) => {
    const date = apt.date
    acc[date] = (acc[date] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const dailyData = Object.entries(dailyAppointments)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-7)

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-serif text-4xl font-bold text-[#111111] mb-2">
            Управление записями
          </h1>
          <p className="text-[#1F1F1F]">Просмотр и управление записями клиентов</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Создать запись
        </Button>
      </motion.div>

      {/* Графики */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Распределение по статусам</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Записи по дням (последние 7 дней)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis dataKey="date" stroke="#1F1F1F" />
                    <YAxis stroke="#1F1F1F" />
                    <Tooltip />
                    <Line type="monotone" dataKey="count" stroke="#111111" strokeWidth={2} dot={{ fill: "#111111", r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Записи</CardTitle>
            <p className="text-sm text-[#1F1F1F]">Список всех записей клиентов</p>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <Input placeholder="Поиск по имени, телефону, услуге или мастеру..." className="mb-4" />
              <Select>
                <SelectTrigger className="w-full md:w-auto">
                  <SelectValue placeholder="Все статусы" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все статусы</SelectItem>
                  <SelectItem value="pending">Ожидает</SelectItem>
                  <SelectItem value="confirmed">Подтверждено</SelectItem>
                  <SelectItem value="completed">Завершено</SelectItem>
                  <SelectItem value="cancelled">Отменено</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Клиент</TableHead>
                  <TableHead>Телефон</TableHead>
                  <TableHead>Услуга</TableHead>
                  <TableHead>Мастер</TableHead>
                  <TableHead>Дата и время</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell className="font-medium">
                      {appointment.clientName}
                    </TableCell>
                    <TableCell>{appointment.phone}</TableCell>
                    <TableCell>{getServiceName(appointment.serviceId)}</TableCell>
                    <TableCell>{getMasterName(appointment.masterId)}</TableCell>
                    <TableCell>
                      {new Date(appointment.date).toLocaleDateString("ru-RU")}, {appointment.time}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          appointment.status === "confirmed"
                            ? "bg-green-100 text-green-700"
                            : appointment.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : appointment.status === "completed"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {statusLabels[appointment.status]}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">Действия</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

