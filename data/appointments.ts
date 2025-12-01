import { Appointment } from "./types"

export const appointments: Appointment[] = [
  {
    id: "1",
    clientName: "Айжан К.",
    phone: "+996 555 123456",
    serviceId: "1",
    masterId: "1",
    date: "2024-12-20",
    time: "10:00",
    status: "confirmed",
    createdAt: "2024-12-18T10:00:00Z",
  },
  {
    id: "2",
    clientName: "Мария С.",
    phone: "+996 555 234567",
    serviceId: "4",
    masterId: "2",
    date: "2024-12-20",
    time: "14:00",
    status: "pending",
    createdAt: "2024-12-19T09:00:00Z",
  },
  {
    id: "3",
    clientName: "Алтынай Б.",
    phone: "+996 555 345678",
    serviceId: "6",
    masterId: "3",
    date: "2024-12-21",
    time: "11:00",
    status: "confirmed",
    createdAt: "2024-12-19T11:00:00Z",
  },
]

