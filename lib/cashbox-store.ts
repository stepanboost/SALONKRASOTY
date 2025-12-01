// Простое хранилище для кассы в памяти
// В продакшене заменить на БД

import { CashboxTransaction } from "@/data/types"
import { cashboxTransactions as initialTransactions } from "@/data/cashbox"

let cashboxStore: CashboxTransaction[] = [...initialTransactions]

export function getTransactions(): CashboxTransaction[] {
  return cashboxStore
}

export function addTransaction(transaction: Omit<CashboxTransaction, "id">): CashboxTransaction {
  const newTransaction: CashboxTransaction = {
    ...transaction,
    id: Date.now().toString(),
  }
  cashboxStore.push(newTransaction)
  return newTransaction
}

export function getTransactionById(id: string): CashboxTransaction | undefined {
  return cashboxStore.find((t) => t.id === id)
}

