import { NextResponse } from "next/server"
import { CashboxTransaction } from "@/data/types"
import { getTransactions, addTransaction } from "@/lib/cashbox-store"

export async function GET() {
  const transactions = getTransactions()
  return NextResponse.json(transactions)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Валидация
    if (!body.type || !body.amount || !body.description || !body.date || !body.category) {
      return NextResponse.json(
        { error: "Не все обязательные поля заполнены" },
        { status: 400 }
      )
    }

    const newTransaction = addTransaction({
      type: body.type,
      amount: Number(body.amount),
      description: body.description,
      date: body.date,
      category: body.category,
    })
    
    return NextResponse.json(
      { message: "Транзакция успешно создана", transaction: newTransaction },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Ошибка при создании транзакции" },
      { status: 500 }
    )
  }
}

