// Простое хранилище для мастеров в памяти
// В продакшене заменить на БД

import { Master } from "@/data/types"
import { masters as initialMasters } from "@/data/masters"

let mastersStore: Master[] = [...initialMasters]

export function getMasters(): Master[] {
  return mastersStore
}

export function getMasterById(id: string): Master | undefined {
  return mastersStore.find((m) => m.id === id)
}

export function addMaster(master: Omit<Master, "id">): Master {
  const newMaster: Master = {
    ...master,
    id: Date.now().toString(),
  }
  mastersStore.push(newMaster)
  return newMaster
}

export function updateMaster(id: string, master: Partial<Master>): Master | undefined {
  const index = mastersStore.findIndex((m) => m.id === id)
  if (index === -1) return undefined
  
  mastersStore[index] = { ...mastersStore[index], ...master }
  return mastersStore[index]
}

export function deleteMaster(id: string): boolean {
  const index = mastersStore.findIndex((m) => m.id === id)
  if (index === -1) return false
  
  mastersStore.splice(index, 1)
  return true
}

