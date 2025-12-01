// Простое хранилище для записей в памяти
// В продакшене заменить на БД

import { Appointment } from "@/data/types"
import { appointments as initialAppointments } from "@/data/appointments"

let appointmentsStore: Appointment[] = [...initialAppointments]

export function getAppointments(): Appointment[] {
  return appointmentsStore
}

export function addAppointment(appointment: Appointment): Appointment {
  appointmentsStore.push(appointment)
  return appointment
}

export function getAppointmentById(id: string): Appointment | undefined {
  return appointmentsStore.find((a) => a.id === id)
}

