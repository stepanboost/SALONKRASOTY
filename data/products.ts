import { Product } from "./types"

export const products: Product[] = [
  {
    id: "1",
    name: "Лак для ногтей OPI",
    category: "Косметика",
    stock: 45,
    price: 1200,
    status: "in_stock",
  },
  {
    id: "2",
    name: "Краска для волос L'Oreal",
    category: "Краски",
    stock: 8,
    price: 2500,
    status: "low_stock",
  },
  {
    id: "3",
    name: "Шампунь профессиональный",
    category: "Уход",
    stock: 32,
    price: 1800,
    status: "in_stock",
  },
  {
    id: "4",
    name: "Крем для рук",
    category: "Уход",
    stock: 2,
    price: 900,
    status: "low_stock",
  },
  {
    id: "5",
    name: "Пилка для ногтей",
    category: "Инструменты",
    stock: 0,
    price: 500,
    status: "out_of_stock",
  },
]

