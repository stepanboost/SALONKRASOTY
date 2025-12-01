"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  FileText,
  Package,
  Calendar,
  Settings,
  Wallet,
  LogOut,
  Menu,
  X,
} from "lucide-react"
import { useState } from "react"

const menuItems = [
  { href: "/admin/dashboard", label: "Дашборд", icon: LayoutDashboard },
  { href: "/admin/users", label: "Пользователи", icon: Users },
  { href: "/admin/content", label: "Контент", icon: FileText },
  { href: "/admin/products", label: "Товары", icon: Package },
  { href: "/admin/appointments", label: "Записи", icon: Calendar },
  { href: "/admin/settings", label: "Настройки", icon: Settings },
  { href: "/admin/cashbox", label: "Касса", icon: Wallet },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white border border-neutral-200 rounded-md"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-white border-r border-neutral-200 z-40 transition-transform md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-neutral-200">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              Салон красоты
            </h2>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-colors",
                    isActive
                      ? "bg-neutral-100 text-[#111111] border-l-2 border-[#111111]"
                      : "text-[#1F1F1F] hover:bg-neutral-50"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="p-4 border-t border-neutral-200">
            <button className="flex items-center gap-3 w-full px-4 py-3 rounded-md text-sm text-[#1F1F1F] hover:bg-neutral-50 transition-colors">
              <LogOut className="h-5 w-5" />
              Выйти
            </button>
          </div>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

