import { NextResponse } from "next/server"
import { Service } from "@/data/types"
import { getServices, addService, updateService, deleteService } from "@/lib/services-store"

export async function GET() {
  const services = getServices()
  return NextResponse.json(services)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Валидация
    if (!body.name || !body.description || !body.price || !body.duration || !body.category) {
      return NextResponse.json(
        { error: "Не все обязательные поля заполнены" },
        { status: 400 }
      )
    }

    const newService = addService({
      name: body.name,
      description: body.description,
      price: Number(body.price),
      duration: Number(body.duration),
      category: body.category,
    })
    
    return NextResponse.json(
      { message: "Услуга успешно создана", service: newService },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при создании услуги" },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { error: "ID услуги обязателен" },
        { status: 400 }
      )
    }

    const updatedService = updateService(body.id, {
      name: body.name,
      description: body.description,
      price: body.price ? Number(body.price) : undefined,
      duration: body.duration ? Number(body.duration) : undefined,
      category: body.category,
    })
    
    if (!updatedService) {
      return NextResponse.json(
        { error: "Услуга не найдена" },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { message: "Услуга успешно обновлена", service: updatedService },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при обновлении услуги" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")
    
    if (!id) {
      return NextResponse.json(
        { error: "ID услуги обязателен" },
        { status: 400 }
      )
    }

    const deleted = deleteService(id)
    
    if (!deleted) {
      return NextResponse.json(
        { error: "Услуга не найдена" },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { message: "Услуга успешно удалена" },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при удалении услуги" },
      { status: 500 }
    )
  }
}

