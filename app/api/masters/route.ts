import { NextResponse } from "next/server"
import { Master } from "@/data/types"
import { getMasters, addMaster, updateMaster, deleteMaster } from "@/lib/masters-store"

export async function GET() {
  const masters = getMasters()
  return NextResponse.json(masters)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Валидация
    if (!body.name || !Array.isArray(body.services)) {
      return NextResponse.json(
        { error: "Не все обязательные поля заполнены" },
        { status: 400 }
      )
    }

    const newMaster = addMaster({
      name: body.name,
      services: body.services,
      photo: body.photo,
    })
    
    return NextResponse.json(
      { message: "Мастер успешно создан", master: newMaster },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при создании мастера" },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { error: "ID мастера обязателен" },
        { status: 400 }
      )
    }

    const updatedMaster = updateMaster(body.id, {
      name: body.name,
      services: body.services,
      photo: body.photo,
    })
    
    if (!updatedMaster) {
      return NextResponse.json(
        { error: "Мастер не найден" },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { message: "Мастер успешно обновлен", master: updatedMaster },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при обновлении мастера" },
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
        { error: "ID мастера обязателен" },
        { status: 400 }
      )
    }

    const deleted = deleteMaster(id)
    
    if (!deleted) {
      return NextResponse.json(
        { error: "Мастер не найден" },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { message: "Мастер успешно удален" },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при удалении мастера" },
      { status: 500 }
    )
  }
}

