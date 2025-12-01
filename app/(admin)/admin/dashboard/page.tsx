"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import {
  Calendar,
  CheckCircle,
  Clock,
  Users,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  UserCheck,
  AlertCircle,
  ShoppingBag,
} from "lucide-react"
import { appointments as initialAppointments } from "@/data/appointments"
import { services } from "@/data/services"
import { masters } from "@/data/masters"
import { products } from "@/data/products"
import { clients } from "@/data/clients"
import { cashboxTransactions } from "@/data/cashbox"
import { Appointment } from "@/data/types"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

// Mock данные для графиков
const revenueData = [
  { month: "Янв", доходы: 45000 },
  { month: "Фев", доходы: 52000 },
  { month: "Мар", доходы: 48000 },
  { month: "Апр", доходы: 61000 },
  { month: "Май", доходы: 55000 },
  { month: "Июн", доходы: 67000 },
]

const totalIncome = cashboxTransactions
  .filter((t) => t.type === "income")
  .reduce((sum, t) => sum + t.amount, 0)
const totalExpenses = cashboxTransactions
  .filter((t) => t.type === "expense")
  .reduce((sum, t) => sum + t.amount, 0)
const balance = totalIncome - totalExpenses

export default function DashboardPage() {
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

  const totalAppointments = appointments.length
  const confirmedAppointments = appointments.filter(
    (a) => a.status === "confirmed"
  ).length
  const pendingAppointments = appointments.filter(
    (a) => a.status === "pending"
  ).length

  const today = new Date().toISOString().split("T")[0]
  const todayAppointments = appointments.filter((a) => a.date === today).length

  const lowStockProducts = products.filter((p) => p.status === "low_stock").length

  const masterLoadData = masters.map((master) => ({
    name: master.name,
    appointments: appointments.filter((a) => a.masterId === master.id).length,
  }))

  const popularServices = services
    .map((service) => ({
      name: service.name,
      count: appointments.filter((a) => a.serviceId === service.id).length,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-serif text-4xl font-bold text-[#111111] mb-2">
          Дашборд статистики
        </h1>
        <p className="text-[#1F1F1F]">
          Комплексная статистика по всем системам салона красоты
        </p>
      </motion.div>

      {/* Ключевые метрики */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#1F1F1F] mb-1">Всего записей</p>
                  <p className="text-2xl font-bold text-[#111111]">
                    {totalAppointments}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-[#1F1F1F]" />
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#1F1F1F] mb-1">Подтверждено</p>
                  <p className="text-2xl font-bold text-[#111111]">
                    {confirmedAppointments}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#1F1F1F] mb-1">Ожидает</p>
                  <p className="text-2xl font-bold text-[#111111]">
                    {pendingAppointments}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#1F1F1F] mb-1">Клиенты</p>
                  <p className="text-2xl font-bold text-[#111111]">
                    {clients.length}
                  </p>
                </div>
                <Users className="h-8 w-8 text-[#1F1F1F]" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Финансовая статистика и общая статистика */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Финансовая статистика</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span className="text-[#1F1F1F]">Доходы</span>
                </div>
                <span className="text-lg font-semibold text-green-600">
                  {totalIncome.toLocaleString()} сом
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-red-600" />
                  <span className="text-[#1F1F1F]">Расходы</span>
                </div>
                <span className="text-lg font-semibold text-red-600">
                  {totalExpenses.toLocaleString()} сом
                </span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                  <span className="text-[#1F1F1F]">Баланс</span>
                </div>
                <span className="text-lg font-semibold text-blue-600">
                  {balance.toLocaleString()} сом
                </span>
              </div>
              <div className="h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#111111" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#111111" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis dataKey="month" stroke="#1F1F1F" />
                    <YAxis stroke="#1F1F1F" />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="доходы"
                      stroke="#111111"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorIncome)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Общая статистика</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[#1F1F1F]">Услуги</span>
                <span className="text-lg font-semibold text-[#111111]">
                  {services.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#1F1F1F]">Мастера</span>
                <span className="text-lg font-semibold text-[#111111]">
                  {masters.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#1F1F1F]">Товары</span>
                <span className="text-lg font-semibold text-[#111111]">
                  {products.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#1F1F1F]">Низкий запас</span>
                <span className="text-lg font-semibold text-red-600">
                  {lowStockProducts}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Статистика клиентов и записи на сегодня */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Статистика клиентов</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Новые", value: clients.filter((c) => c.status === "new").length, color: "#3B82F6" },
                        { name: "Постоянные", value: clients.filter((c) => c.status === "regular").length, color: "#10B981" },
                        { name: "Капризные", value: clients.filter((c) => c.status === "vip").length, color: "#EF4444" },
                        { name: "Заблокированные", value: clients.filter((c) => c.status === "blocked").length, color: "#6B7280" },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {[
                        { name: "Новые", value: clients.filter((c) => c.status === "new").length, color: "#3B82F6" },
                        { name: "Постоянные", value: clients.filter((c) => c.status === "regular").length, color: "#10B981" },
                        { name: "Капризные", value: clients.filter((c) => c.status === "vip").length, color: "#EF4444" },
                        { name: "Заблокированные", value: clients.filter((c) => c.status === "blocked").length, color: "#6B7280" },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[#1F1F1F]">Новые клиенты</span>
                  <span className="px-2 py-1 rounded-full bg-blue-100 text-sm font-medium text-blue-700">
                    {clients.filter((c) => c.status === "new").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#1F1F1F]">Постоянные клиенты</span>
                  <span className="px-2 py-1 rounded-full bg-green-100 text-sm font-medium text-green-700">
                    {clients.filter((c) => c.status === "regular").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#1F1F1F]">Капризные клиенты</span>
                  <span className="px-2 py-1 rounded-full bg-red-100 text-sm font-medium text-red-700">
                    {clients.filter((c) => c.status === "vip").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#1F1F1F]">Заблокированные</span>
                  <span className="px-2 py-1 rounded-full bg-neutral-200 text-sm font-medium text-[#1F1F1F]">
                    {clients.filter((c) => c.status === "blocked").length}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Записи на сегодня</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={popularServices}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis dataKey="name" stroke="#1F1F1F" angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#1F1F1F" />
                    <Tooltip />
                    <Bar dataKey="count" fill="#111111" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[#1F1F1F]">Сегодня</span>
                  <span className="text-lg font-semibold text-[#111111]">
                    {todayAppointments}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#1F1F1F]">Предстоящие</span>
                  <span className="text-lg font-semibold text-[#111111]">
                    {pendingAppointments}
                  </span>
                </div>
                <div className="pt-4 border-t border-neutral-200">
                  <p className="text-sm font-medium text-[#1F1F1F] mb-2">
                    Популярные услуги
                  </p>
                  <ul className="space-y-1">
                    {popularServices.map((service) => (
                      <li
                        key={service.name}
                        className="text-sm text-[#1F1F1F] flex justify-between"
                      >
                        <span>{service.name}</span>
                        <span className="font-medium">{service.count}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Нагрузка по мастерам */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Нагрузка по мастерам</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={masterLoadData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                  <XAxis dataKey="name" stroke="#1F1F1F" />
                  <YAxis stroke="#1F1F1F" />
                  <Tooltip />
                  <Bar dataKey="appointments" fill="#111111" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {masterLoadData.map((master) => {
                const loadLevel =
                  master.appointments < 3
                    ? "low"
                    : master.appointments < 6
                    ? "medium"
                    : "high"
                const loadColor =
                  loadLevel === "low"
                    ? "bg-green-100 text-green-700"
                    : loadLevel === "medium"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
                return (
                  <div
                    key={master.name}
                    className="flex items-center justify-between"
                  >
                    <span className="text-[#1F1F1F]">{master.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-[#1F1F1F]">
                        {master.appointments} записей
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${loadColor}`}
                      >
                        {loadLevel === "low"
                          ? "Низкая"
                          : loadLevel === "medium"
                          ? "Средняя"
                          : "Высокая"}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Важные уведомления */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Внимание</CardTitle>
            <p className="text-sm text-[#1F1F1F]">Важные уведомления</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-4 rounded-md bg-green-50 border border-green-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-green-900">
                      Запасы в норме
                    </p>
                    <p className="text-sm text-green-700">
                      Все товары в достаточном количестве
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

