// Простое хранилище для услуг в памяти
// В продакшене заменить на БД

import { Service } from "@/data/types"
import { services as initialServices } from "@/data/services"

let servicesStore: Service[] = [...initialServices]

export function getServices(): Service[] {
  return servicesStore
}

export function getServiceById(id: string): Service | undefined {
  return servicesStore.find((s) => s.id === id)
}

export function addService(service: Omit<Service, "id">): Service {
  const newService: Service = {
    ...service,
    id: Date.now().toString(),
  }
  servicesStore.push(newService)
  return newService
}

export function updateService(id: string, service: Partial<Service>): Service | undefined {
  const index = servicesStore.findIndex((s) => s.id === id)
  if (index === -1) return undefined
  
  servicesStore[index] = { ...servicesStore[index], ...service }
  return servicesStore[index]
}

export function deleteService(id: string): boolean {
  const index = servicesStore.findIndex((s) => s.id === id)
  if (index === -1) return false
  
  servicesStore.splice(index, 1)
  return true
}

