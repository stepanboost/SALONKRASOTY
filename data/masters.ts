import { Master } from "./types"
import { services } from "./services"

export const masters: Master[] = [
  {
    id: "1",
    name: "Анна",
    services: ["1", "2", "7"], // Маникюр, Педикюр, Брови
  },
  {
    id: "2",
    name: "Айгуль",
    services: ["3", "4", "5"], // Стрижка, Окрашивание, Укладка
  },
  {
    id: "3",
    name: "Жанна",
    services: ["6", "8"], // Макияж, Ресницы
  },
  {
    id: "4",
    name: "Мария",
    services: ["1", "2", "7", "8"], // Маникюр, Педикюр, Брови, Ресницы
  },
  {
    id: "5",
    name: "Елена",
    services: ["3", "4", "5", "6"], // Все парикмахерские + макияж
  },
]

export function getMasterServices(masterId: string) {
  const master = masters.find((m) => m.id === masterId)
  if (!master) return []
  return services.filter((s) => master.services.includes(s.id))
}

