import { NextResponse } from "next/server"
import { Appointment } from "@/data/types"
import { getAppointments, addAppointment } from "@/lib/appointments-store"

export async function GET() {
  const appointments = getAppointments()
  return NextResponse.json(appointments)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Валидация
    if (!body.name || !body.phone || !body.serviceId || !body.date || !body.time) {
      return NextResponse.json(
        { error: "Не все обязательные поля заполнены" },
        { status: 400 }
      )
    }

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      clientName: body.name,
      phone: body.phone,
      serviceId: body.serviceId,
      masterId: body.masterId || undefined,
      date: body.date,
      time: body.time,
      status: body.status || "pending",
      comment: body.comment || undefined,
      createdAt: body.createdAt || new Date().toISOString(),
    }

    addAppointment(newAppointment)
    
    return NextResponse.json(
      { message: "Заявка успешно создана", id: newAppointment.id },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при создании заявки" },
      { status: 500 }
    )
  }
}

