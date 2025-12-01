"use client"

import { Bell, User } from "lucide-react"
import { users } from "@/data/users"

export function AdminTopbar() {
  const currentUser = users[0] // В реальном приложении брать из контекста/сессии

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-neutral-200">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-medium text-[#111111]">
            {/* Название страницы будет передаваться через props или контекст */}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-neutral-50 rounded-md transition-colors">
            <Bell className="h-5 w-5 text-[#1F1F1F]" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-neutral-200 flex items-center justify-center">
              <User className="h-4 w-4 text-[#1F1F1F]" />
            </div>
            <span className="text-sm text-[#1F1F1F]">{currentUser.name}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

