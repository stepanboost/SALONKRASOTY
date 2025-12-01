export interface Service {
  id: string
  name: string
  description: string
  price: number
  duration: number // в минутах
  category: string
}

export interface Master {
  id: string
  name: string
  services: string[] // ID услуг
  photo?: string
}

export interface Product {
  id: string
  name: string
  category: string
  stock: number
  price: number
  status: "in_stock" | "low_stock" | "out_of_stock"
}

export interface Appointment {
  id: string
  clientName: string
  phone: string
  serviceId: string
  masterId?: string
  date: string
  time: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  comment?: string
  createdAt: string
}

export interface Client {
  id: string
  name: string
  phone: string
  email?: string
  status: "new" | "regular" | "vip" | "blocked"
  appointmentsCount: number
  lastVisit?: string
}

export interface User {
  id: string
  name: string
  role: "admin" | "master"
  phone: string
  email: string
  status: "active" | "inactive"
}

export interface CashboxTransaction {
  id: string
  type: "income" | "expense"
  amount: number
  description: string
  date: string
  category: string
}

