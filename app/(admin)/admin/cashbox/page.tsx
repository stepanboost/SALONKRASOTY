"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { cashboxTransactions as initialTransactions } from "@/data/cashbox"
import { CashboxTransaction } from "@/data/types"
import { services } from "@/data/services"
import { products } from "@/data/products"
import { masters } from "@/data/masters"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Plus, Minus, Sparkles } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

export default function CashboxPage() {
  const { toast } = useToast()
  const [transactions, setTransactions] = useState<CashboxTransaction[]>(initialTransactions)
  const [addAmount, setAddAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [transactionForm, setTransactionForm] = useState({
    serviceId: "",
    masterId: "",
    productId: "",
    overtime: "",
    totalAmount: "",
    type: "income" as "income" | "expense",
    date: new Date().toISOString().split("T")[0],
  })
  const [period, setPeriod] = useState<"day" | "week" | "month">("day")

  useEffect(() => {
    loadTransactions()
  }, [])

  const loadTransactions = () => {
    fetch("/api/cashbox")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setTransactions(data)
        }
      })
      .catch((err) => console.error("Ошибка загрузки транзакций:", err))
  }

  const handleAddMoney = async () => {
    if (!addAmount || Number(addAmount) <= 0) {
      toast({
        title: "Ошибка",
        description: "Введите корректную сумму",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch("/api/cashbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "income",
          amount: Number(addAmount),
          description: "Пополнение кассы",
          date: new Date().toISOString().split("T")[0],
          category: "Пополнение",
        }),
      })

      if (response.ok) {
        toast({
          title: "Успешно",
          description: "Деньги добавлены в кассу",
          variant: "success",
        })
        setAddAmount("")
        loadTransactions()
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Не удалось добавить деньги",
        variant: "destructive",
      })
    }
  }

  const handleWithdrawMoney = async () => {
    if (!withdrawAmount || Number(withdrawAmount) <= 0) {
      toast({
        title: "Ошибка",
        description: "Введите корректную сумму",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch("/api/cashbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "expense",
          amount: Number(withdrawAmount),
          description: "Снятие денег из кассы",
          date: new Date().toISOString().split("T")[0],
          category: "Снятие",
        }),
      })

      if (response.ok) {
        toast({
          title: "Успешно",
          description: "Деньги сняты из кассы",
          variant: "success",
        })
        setWithdrawAmount("")
        loadTransactions()
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Не удалось снять деньги",
        variant: "destructive",
      })
    }
  }

  const handleCreateTransaction = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!transactionForm.totalAmount || Number(transactionForm.totalAmount) <= 0) {
      toast({
        title: "Ошибка",
        description: "Введите корректную сумму",
        variant: "destructive",
      })
      return
    }

    let description = ""
    if (transactionForm.serviceId) {
      const service = services.find((s) => s.id === transactionForm.serviceId)
      const master = masters.find((m) => m.id === transactionForm.masterId)
      description = `Услуга: ${service?.name || ""}${master ? `, Мастер: ${master.name}` : ""}`
    } else if (transactionForm.productId) {
      const product = products.find((p) => p.id === transactionForm.productId)
      description = `Товар: ${product?.name || ""}`
    } else if (transactionForm.overtime) {
      description = `Сверхурочные: ${transactionForm.overtime} сом`
    }

    try {
      const response = await fetch("/api/cashbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: transactionForm.type,
          amount: Number(transactionForm.totalAmount),
          description: description || "Транзакция",
          date: transactionForm.date,
          category: transactionForm.serviceId ? "Услуга" : transactionForm.productId ? "Товар" : "Сверхурочные",
        }),
      })

      if (response.ok) {
        toast({
          title: "Успешно",
          description: "Транзакция создана",
          variant: "success",
        })
        setTransactionForm({
          serviceId: "",
          masterId: "",
          productId: "",
          overtime: "",
          totalAmount: "",
          type: "income",
          date: new Date().toISOString().split("T")[0],
        })
        loadTransactions()
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Не удалось создать транзакцию",
        variant: "destructive",
      })
    }
  }

  const { monthIncome, monthExpenses } = useMemo(() => {
    const currentMonth = new Date().toISOString().slice(0, 7) // YYYY-MM
    const monthTransactions = transactions.filter((t) =>
      t.date.startsWith(currentMonth)
    )
    const income = monthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0)
    const expenses = monthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0)
    return { monthIncome: income, monthExpenses: expenses }
  }, [transactions])

  const today = new Date().toISOString().split("T")[0]
  const todayIncome = transactions
    .filter((t) => t.date === today && t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)
  const todayExpenses = transactions
    .filter((t) => t.date === today && t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)
  const todayBalance = todayIncome - todayExpenses

  // Данные для графика по дням
  const dailyData = transactions.reduce((acc, t) => {
    const date = t.date
    if (!acc[date]) {
      acc[date] = { date, доходы: 0, расходы: 0, баланс: 0 }
    }
    if (t.type === "income") {
      acc[date].доходы += t.amount
    } else {
      acc[date].расходы += t.amount
    }
    acc[date].баланс = acc[date].доходы - acc[date].расходы
    return acc
  }, {} as Record<string, { date: string; доходы: number; расходы: number; баланс: number }>)

  const chartData = Object.values(dailyData)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-30)

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)
  const netProfit = totalIncome - totalExpenses

  const todayTransactions = transactions.filter((t) => t.date === today)

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("ru-RU")
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-serif text-4xl font-bold text-[#111111] mb-2">
          Касса
        </h1>
        <p className="text-[#1F1F1F]">Управление доходами и расходами салона</p>
        <p className="text-sm text-[#1F1F1F]/60 mt-1">
          Сегодня: {new Date().toLocaleDateString("ru-RU", { day: "2-digit", month: "long", year: "numeric" })}
        </p>
      </motion.div>

      {/* Статистика за сегодня */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Доходы</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-3xl font-bold text-green-600">
                    {todayIncome.toLocaleString()} сом
                  </p>
                  <p className="text-sm text-[#1F1F1F]">Сегодня: {new Date().toLocaleDateString("ru-RU")}</p>
                </div>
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
              <CardTitle>Расходы</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <TrendingDown className="h-8 w-8 text-red-600" />
                <div>
                  <p className="text-3xl font-bold text-red-600">
                    {todayExpenses.toLocaleString()} сом
                  </p>
                  <p className="text-sm text-[#1F1F1F]">Сегодня: {new Date().toLocaleDateString("ru-RU")}</p>
                </div>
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
            <CardHeader>
              <CardTitle>Баланс</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-600 font-bold">₽</span>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600">
                    {todayBalance.toLocaleString()} сом
                  </p>
                  <p className="text-sm text-[#1F1F1F]">Сегодня: {new Date().toLocaleDateString("ru-RU")}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Быстрые операции */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Добавить деньги в кассу</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="addAmount">Сумма</Label>
                <Input
                  id="addAmount"
                  type="number"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                  placeholder="0"
                  className="border-neutral-200 focus:border-[#111111]"
                />
              </div>
              <Button
                onClick={handleAddMoney}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Добавить
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Снять деньги из кассы</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="withdrawAmount">Сумма</Label>
                <Input
                  id="withdrawAmount"
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="0"
                  className="border-neutral-200 focus:border-[#111111]"
                />
              </div>
              <Button
                onClick={handleWithdrawMoney}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                <Minus className="h-4 w-4 mr-2" />
                Снять
              </Button>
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
              <CardTitle>Инкассация</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                onClick={async () => {
                  const amount = todayBalance
                  if (amount > 0) {
                    try {
                      const response = await fetch("/api/cashbox", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          type: "expense",
                          amount: amount,
                          description: "Инкассация",
                          date: new Date().toISOString().split("T")[0],
                          category: "Инкассация",
                        }),
                      })

                      if (response.ok) {
                        toast({
                          title: "Успешно",
                          description: "Инкассация выполнена",
                          variant: "success",
                        })
                        loadTransactions()
                      }
                    } catch (error) {
                      toast({
                        title: "Ошибка",
                        description: "Не удалось выполнить инкассацию",
                        variant: "destructive",
                      })
                    }
                  }
                }}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Инкассация
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Форма добавления транзакции */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Добавить транзакцию</CardTitle>
            <p className="text-sm text-[#1F1F1F]">Формирование транзакции по услуге, товару или сверхурочным</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateTransaction} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="service">Услуга + Мастер</Label>
                <Select
                  value={transactionForm.serviceId}
                  onValueChange={(value) => {
                    setTransactionForm({ ...transactionForm, serviceId: value, masterId: "" })
                    const service = services.find((s) => s.id === value)
                    if (service) {
                      setTransactionForm((prev) => ({ ...prev, totalAmount: service.price.toString() }))
                    }
                  }}
                >
                  <SelectTrigger id="service" className="border-neutral-200 focus:border-[#111111]">
                    <SelectValue placeholder="Выберите услугу" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name} - {service.price} сом
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {transactionForm.serviceId && (
                  <Select
                    value={transactionForm.masterId}
                    onValueChange={(value) => setTransactionForm({ ...transactionForm, masterId: value })}
                  >
                    <SelectTrigger className="border-neutral-200 focus:border-[#111111]">
                      <SelectValue placeholder="Выберите мастера" />
                    </SelectTrigger>
                    <SelectContent>
                      {masters
                        .filter((m) => m.services.includes(transactionForm.serviceId))
                        .map((master) => (
                          <SelectItem key={master.id} value={master.id}>
                            {master.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="product">Товар</Label>
                <Select
                  value={transactionForm.productId}
                  onValueChange={(value) => {
                    setTransactionForm({ ...transactionForm, productId: value, serviceId: "", masterId: "" })
                    const product = products.find((p) => p.id === value)
                    if (product) {
                      setTransactionForm((prev) => ({ ...prev, totalAmount: product.price.toString() }))
                    }
                  }}
                >
                  <SelectTrigger id="product" className="border-neutral-200 focus:border-[#111111]">
                    <SelectValue placeholder="Выберите товар" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name} - {product.price} сом
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="overtime">Сверхурочные (сом)</Label>
                <Input
                  id="overtime"
                  type="number"
                  value={transactionForm.overtime}
                  onChange={(e) => {
                    setTransactionForm({ ...transactionForm, overtime: e.target.value, totalAmount: e.target.value })
                  }}
                  placeholder="Сумма сверхурочных"
                  className="border-neutral-200 focus:border-[#111111]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="totalAmount">Общая сумма (сом)</Label>
                <Input
                  id="totalAmount"
                  type="number"
                  required
                  value={transactionForm.totalAmount}
                  onChange={(e) => setTransactionForm({ ...transactionForm, totalAmount: e.target.value })}
                  placeholder="Общая сумма"
                  className="border-neutral-200 focus:border-[#111111]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Тип транзакции</Label>
                <Select
                  value={transactionForm.type}
                  onValueChange={(value: "income" | "expense") =>
                    setTransactionForm({ ...transactionForm, type: value })
                  }
                >
                  <SelectTrigger id="type" className="border-neutral-200 focus:border-[#111111]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Доход</SelectItem>
                    <SelectItem value="expense">Расход</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Дата транзакции</Label>
                <Input
                  id="date"
                  type="date"
                  required
                  value={transactionForm.date}
                  onChange={(e) => setTransactionForm({ ...transactionForm, date: e.target.value })}
                  className="border-neutral-200 focus:border-[#111111]"
                />
              </div>

              <div className="md:col-span-2">
                <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white">
                  Создать транзакцию
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Сегодняшние транзакции */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Сегодняшние транзакции</CardTitle>
            <p className="text-sm text-[#1F1F1F]">
              Транзакции за {new Date().toLocaleDateString("ru-RU", { day: "2-digit", month: "long", year: "numeric" })}
            </p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Дата</TableHead>
                  <TableHead>Услуга</TableHead>
                  <TableHead>Товар</TableHead>
                  <TableHead>Сверхурочные</TableHead>
                  <TableHead>Сумма</TableHead>
                  <TableHead>Тип</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todayTransactions.length > 0 ? (
                  todayTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>{formatDate(transaction.date)}</TableCell>
                      <TableCell>—</TableCell>
                      <TableCell>—</TableCell>
                      <TableCell>—</TableCell>
                      <TableCell
                        className={
                          transaction.type === "income"
                            ? "text-green-600 font-semibold"
                            : "text-red-600 font-semibold"
                        }
                      >
                        {transaction.type === "income" ? "+" : "-"}
                        {transaction.amount.toLocaleString()} сом
                      </TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            transaction.type === "income"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {transaction.type === "income" ? "Доход" : "Расход"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-[#1F1F1F] py-8">
                      Нет транзакций за сегодня
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      {/* Финансовые отчеты */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Финансовые отчеты</CardTitle>
            <p className="text-sm text-[#1F1F1F]">Отчеты по доходам и расходам за выбранный период</p>
            <div className="flex gap-2 mt-4">
              <Button
                variant={period === "day" ? "default" : "outline"}
                size="sm"
                onClick={() => setPeriod("day")}
                className={period === "day" ? "bg-pink-600 hover:bg-pink-700" : ""}
              >
                День
              </Button>
              <Button
                variant={period === "week" ? "default" : "outline"}
                size="sm"
                onClick={() => setPeriod("week")}
                className={period === "week" ? "bg-pink-600 hover:bg-pink-700" : ""}
              >
                Неделя
              </Button>
              <Button
                variant={period === "month" ? "default" : "outline"}
                size="sm"
                onClick={() => setPeriod("month")}
                className={period === "month" ? "bg-pink-600 hover:bg-pink-700" : ""}
              >
                Месяц
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-sm text-[#1F1F1F] mb-1">Общий доход</p>
                <p className="text-2xl font-bold text-green-600">{totalIncome.toLocaleString()} сом</p>
              </div>
              <div>
                <p className="text-sm text-[#1F1F1F] mb-1">Общие расходы</p>
                <p className="text-2xl font-bold text-red-600">{totalExpenses.toLocaleString()} сом</p>
              </div>
              <div>
                <p className="text-sm text-[#1F1F1F] mb-1">Чистая прибыль</p>
                <p className="text-2xl font-bold text-blue-600">{netProfit.toLocaleString()} сом</p>
              </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Дата</TableHead>
                  <TableHead>Доходы</TableHead>
                  <TableHead>Расходы</TableHead>
                  <TableHead>Баланс</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chartData.slice(-7).map((data, index) => (
                  <TableRow key={index}>
                    <TableCell>{formatDate(data.date)}</TableCell>
                    <TableCell className="text-green-600 font-semibold">
                      {data.доходы.toLocaleString()} сом
                    </TableCell>
                    <TableCell className="text-red-600 font-semibold">
                      {data.расходы.toLocaleString()} сом
                    </TableCell>
                    <TableCell className="text-blue-600 font-semibold">
                      {data.баланс.toLocaleString()} сом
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

