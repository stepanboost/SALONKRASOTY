import { NextResponse } from "next/server"
import { getUserByEmail } from "@/lib/users-store"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Валидация
    if (!body.email || !body.password) {
      return NextResponse.json(
        { error: "Email и пароль обязательны" },
        { status: 400 }
      )
    }

    // Поиск пользователя
    const user = getUserByEmail(body.email)
    if (!user) {
      return NextResponse.json(
        { error: "Неверный email или пароль" },
        { status: 401 }
      )
    }

    // Проверка пароля
    if (user.password !== body.password) {
      return NextResponse.json(
        { error: "Неверный email или пароль" },
        { status: 401 }
      )
    }

    // Проверка статуса
    if (user.status !== "active") {
      return NextResponse.json(
        { error: "Аккаунт неактивен" },
        { status: 403 }
      )
    }

    // Не возвращаем пароль в ответе
    const { password, ...userWithoutPassword } = user
    
    return NextResponse.json(
      { message: "Успешный вход", user: userWithoutPassword },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при входе" },
      { status: 500 }
    )
  }
}

