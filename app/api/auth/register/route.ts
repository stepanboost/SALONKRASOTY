import { NextResponse } from "next/server"
import { addUser, getUserByEmail } from "@/lib/users-store"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Валидация
    if (!body.name || !body.email || !body.password || !body.phone) {
      return NextResponse.json(
        { error: "Не все обязательные поля заполнены" },
        { status: 400 }
      )
    }

    // Проверка на существующего пользователя
    const existingUser = getUserByEmail(body.email)
    if (existingUser) {
      return NextResponse.json(
        { error: "Пользователь с таким email уже существует" },
        { status: 400 }
      )
    }

    // Создание нового пользователя
    const newUser = addUser({
      name: body.name,
      email: body.email,
      password: body.password,
      phone: body.phone,
      role: body.role || "admin",
      status: "active",
    })

    // Не возвращаем пароль в ответе
    const { password, ...userWithoutPassword } = newUser
    
    return NextResponse.json(
      { message: "Пользователь успешно зарегистрирован", user: userWithoutPassword },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при регистрации" },
      { status: 500 }
    )
  }
}

