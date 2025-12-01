import { CashboxTransaction } from "./types"

export const cashboxTransactions: CashboxTransaction[] = [
  {
    id: "1",
    type: "income",
    amount: 800,
    description: "Маникюр - Айжан К.",
    date: "2024-12-20",
    category: "Услуги",
  },
  {
    id: "2",
    type: "income",
    amount: 3500,
    description: "Окрашивание - Мария С.",
    date: "2024-12-20",
    category: "Услуги",
  },
  {
    id: "3",
    type: "expense",
    amount: 5000,
    description: "Закупка косметики",
    date: "2024-12-19",
    category: "Закупки",
  },
  {
    id: "4",
    type: "income",
    amount: 2000,
    description: "Макияж - Алтынай Б.",
    date: "2024-12-21",
    category: "Услуги",
  },
]

